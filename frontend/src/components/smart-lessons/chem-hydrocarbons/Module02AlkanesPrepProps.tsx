import React, { useState } from 'react';
import { FlaskConical, Flame } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

interface AlkanePrep {
  id: string;
  name: string;
  equation: string;
  keyRule: string;
}

const ALKANE_PREPS: AlkanePrep[] = [
  {
    id: 'hydrogenation',
    name: 'Sabatier–Senderens Hydrogenation',
    equation: String.raw`\text{R–CH=CH}_2 + \text{H}_2 \xrightarrow{\text{Ni/Pd/Pt}} \text{R–CH}_2\text{–CH}_3`,
    keyRule: 'Syn addition of H₂ over metal catalyst reduces alkenes/alkynes smoothly to alkanes (Pt/Pd work at 298 K; Ni needs ~523–573 K).',
  },
  {
    id: 'wurtz',
    name: 'Wurtz Coupling Reaction',
    equation: String.raw`2\,\text{R–X} + 2\,\text{Na} \xrightarrow{\text{dry ether}} \text{R–R} + 2\,\text{NaX}`,
    keyRule: 'Doubles symmetrical alkyl chains (gives even-carbon alkanes cleanly). Mixing R–X + R′–X yields a 3-alkane mixture (R–R, R′–R′, R–R′); fails on 3° halides due to elimination!',
  },
  {
    id: 'decarboxylation',
    name: 'Soda-Lime Decarboxylation',
    equation: String.raw`\text{R–COO}^-\text{Na}^+ + \text{NaOH} \xrightarrow{\text{CaO}, \Delta} \text{R–H} + \text{Na}_2\text{CO}_3`,
    keyRule: 'Produces an alkane with ONE FEWER carbon than the parent carboxylate salt (step-down reaction!).',
  },
  {
    id: 'kolbe',
    name: 'Kolbe’s Electrolytic Synthesis',
    equation: String.raw`2\,\text{RCOO}^-\text{Na}^+ + 2\,\text{H}_2\text{O} \xrightarrow{\text{electrolysis}} \underbrace{\text{R–R} + 2\text{CO}_2}_{\text{Anode}} + \underbrace{\text{H}_2 + 2\text{NaOH}}_{\text{Cathode}}`,
    keyRule: 'Decarboxylative radical dimerisation at the anode; cathode yields H₂(g) and alkaline NaOH (methane CANNOT be prepared by Kolbe or Wurtz!).',
  },
];

export const Module02AlkanesPrepProps: React.FC = () => {
  const [prepId, setPrepId] = useState<string>('wurtz');
  const [pentaneIsomer, setPentaneIsomer] = useState<'npentane' | 'isopentane' | 'neopentane'>('npentane');

  const prep = ALKANE_PREPS.find((p) => p.id === prepId) || ALKANE_PREPS[0];

  const bpMap = {
    npentane: { name: 'n-Pentane (straight chain)', bpK: 309.1, mpK: 143, note: 'Largest cylindrical surface area → strongest London dispersion → highest boiling point.' },
    isopentane: { name: '2-Methylbutane (1 branch)', bpK: 300.9, mpK: 113, note: 'Moderate branching lowers contact area and boiling point.' },
    neopentane: { name: '2,2-Dimethylpropane (2 branches)', bpK: 282.5, mpK: 256, note: 'Spherical shape minimizes surface contact (lowest bp 282.5 K!), yet tight crystal packing spikes melting point to 256 K!' },
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2.1 Alkanes: Synthetic Routes, Branching Effects &amp; Melting Alternation
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Historically named <em>paraffins</em> (Latin <em>parum affinis</em> = little affinity) because nonpolar C–C/C–H <InlineMath math={String.raw`\sigma`} /> bonds resist acids, bases, and ionic oxidants. Notice two physical rules in alkanes: (1) <strong className="text-amber-300">branching always lowers boiling point</strong> by turning rods into spheres and reducing van der Waals contact area, and (2) <strong className="text-cyan-300">even-carbon n-alkanes pack more symmetrically</strong> in crystals than odd-carbon ones, giving a saw-tooth melting-point alternation!
        </p>
        <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
          <BlockMath math={String.raw`\text{Combustion: } \text{C}_n\text{H}_{2n+2} + \left(\frac{3n+1}{2}\right)\text{O}_2 \longrightarrow n\,\text{CO}_2 + (n+1)\,\text{H}_2\text{O} \quad (\Delta_c H < 0)`} />
        </div>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            Alkane Preparation &amp; Pentane Branching Lab
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {ALKANE_PREPS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPrepId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                prepId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          <BlockMath math={prep.equation} />
          <p className="text-slate-300">{prep.keyRule}</p>
        </div>

        {/* Pentane branching explorer */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-400" /> C₅H₁₂ Isomers: Boiling Point vs Melting Point Paradox
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['npentane', 'isopentane', 'neopentane'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setPentaneIsomer(k)}
                className={`py-1.5 px-2 rounded-lg font-semibold border cursor-pointer ${
                  pentaneIsomer === k ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {bpMap[k].name.split(' (')[0]}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block">Boiling Point</span>
              <span className="font-mono font-bold text-amber-300 text-base">{bpMap[pentaneIsomer].bpK} K</span>
            </div>
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block">Melting Point</span>
              <span className="font-mono font-bold text-emerald-300 text-base">{bpMap[pentaneIsomer].mpK} K</span>
            </div>
          </div>
          <p className="text-slate-300">{bpMap[pentaneIsomer].note}</p>
        </div>
      </section>
    </div>
  );
};
