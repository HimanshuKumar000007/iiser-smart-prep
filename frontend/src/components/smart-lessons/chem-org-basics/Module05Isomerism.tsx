import React, { useState } from 'react';
import { Split, CheckCircle2 } from 'lucide-react';
import { InlineMath } from './MathView';

type IsomerCategory = 'chain' | 'position' | 'functional' | 'metamerism' | 'tautomerism' | 'geometrical';

const ISOMER_EXAMPLES: Record<
  IsomerCategory,
  { title: string; pair: string; difference: string }
> = {
  chain: {
    title: 'Chain Isomerism',
    pair: 'Pentane vs 2-Methylbutane (Isopentane) vs 2,2-Dimethylpropane',
    difference: 'Identical molecular formula (C₅H₁₂) and functional group, different carbon-chain branching.',
  },
  position: {
    title: 'Position Isomerism',
    pair: 'Propan-1-ol vs Propan-2-ol',
    difference: 'Same parent carbon skeleton (C₃), different locant position of –OH or multiple bond.',
  },
  functional: {
    title: 'Functional Group Isomerism',
    pair: 'Propanone (CH₃COCH₃) vs Propanal (CH₃CH₂CHO); Ethanol vs Methoxymethane',
    difference: 'Same molecular formula, completely different functional groups and chemical classes.',
  },
  metamerism: {
    title: 'Metamerism',
    pair: 'Methoxypropane (CH₃–O–C₃H₇) vs Ethoxyethane (C₂H₅–O–C₂H₅)',
    difference: 'Unequal alkyl chains flanking a polyvalent heteroatom bridge (–O–, –S–, –NH–, –CO–).',
  },
  tautomerism: {
    title: 'Keto–Enol Tautomerism',
    pair: 'Acetone ⇌ Prop-1-en-2-ol (dynamic proton + π-bond shift requiring α-H)',
    difference: 'Rapid equilibrium between constitutional isomers (NOT resonance, because an atom moves!).',
  },
  geometrical: {
    title: 'Geometrical Isomerism (cis/trans & E/Z)',
    pair: 'cis-But-2-ene vs trans-But-2-ene',
    difference: 'Restricted C=C rotation with two distinct substituents on EACH sp² alkene carbon.',
  },
};

export const Module05Isomerism: React.FC = () => {
  const [cat, setCat] = useState<IsomerCategory>('tautomerism');
  const [highGroupSideLeft, setHighGroupSideLeft] = useState<'top' | 'bottom'>('top');
  const [highGroupSideRight, setHighGroupSideRight] = useState<'top' | 'bottom'>('top');

  const isZ = highGroupSideLeft === highGroupSideRight;
  const ex = ISOMER_EXAMPLES[cat];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          5.1 Structural (Constitutional) Isomerism &amp; Stereoisomerism
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Compounds with identical molecular formulas diverge along two main branches: <strong className="text-amber-300">structural (constitutional) isomers</strong> differ in atom-to-atom connectivity, whereas <strong className="text-cyan-300">stereoisomers</strong> share identical connectivity but differ in 3D spatial arrangement (optical enantiomers/diastereomers and restricted-rotation geometrical isomers).
        </p>

        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 flex items-start gap-2.5 text-xs text-slate-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">CIP Priority Rule for E/Z:</strong> Rank the two groups attached to each alkene carbon by higher atomic number (<InlineMath math={String.raw`\text{I} > \text{Br} > \text{Cl} > \text{F} > \text{O} > \text{N} > \text{C} > \text{H}`} />). Higher-priority groups on the <strong className="text-cyan-300">same side → Z (Zusammen)</strong>; <strong className="text-amber-300">opposite sides → E (Entgegen)</strong>.
          </span>
        </div>
      </section>

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Split className="w-5 h-5 text-amber-400" />
            Isomer Taxonomy Explorer &amp; CIP E/Z Configurator
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(ISOMER_EXAMPLES) as IsomerCategory[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCat(key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer capitalize ${
                cat === key ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5 text-xs">
          <div className="font-bold text-white text-sm">{ex.title}</div>
          <div className="font-mono text-amber-300">{ex.pair}</div>
          <p className="text-slate-300">{ex.difference}</p>
        </div>

        {/* Interactive E/Z Configurator */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            Interactive CIP Alkene Stereodescriptor (C=C Priority Check)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#040711] p-3 border border-white/10 space-y-2">
              <span className="text-slate-400 block">Left C₁ Higher-Priority Group Position:</span>
              <div className="flex gap-2">
                {(['top', 'bottom'] as const).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setHighGroupSideLeft(pos)}
                    className={`flex-1 py-1 rounded font-mono border cursor-pointer uppercase ${
                      highGroupSideLeft === pos ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-[#040711] p-3 border border-white/10 space-y-2">
              <span className="text-slate-400 block">Right C₂ Higher-Priority Group Position:</span>
              <div className="flex gap-2">
                {(['top', 'bottom'] as const).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setHighGroupSideRight(pos)}
                    className={`flex-1 py-1 rounded font-mono border cursor-pointer uppercase ${
                      highGroupSideRight === pos ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-[#090F22] border border-amber-500/25 p-3 font-mono font-bold text-center text-sm">
            Result:{' '}
            <span className={isZ ? 'text-cyan-300' : 'text-amber-300'}>
              {isZ ? '(Z)-Isomer (Priority #1 groups on SAME side)' : '(E)-Isomer (Priority #1 groups on OPPOSITE sides)'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
