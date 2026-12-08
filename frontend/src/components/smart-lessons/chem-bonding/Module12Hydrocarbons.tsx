import React, { useMemo, useState } from 'react';
import { Hexagon } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { HYDROCARBON_3D_STRUCTURES } from './bondingEngine';
import { Molecule3DViewport } from './Molecule3DViewport';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type HydrocarbonId = 'ethane' | 'ethene' | 'ethyne';

const HYDROCARBON_METRICS: Record<
  HydrocarbonId,
  {
    formula: string;
    name: string;
    hybrid: string;
    ccLengthPm: number;
    chLengthPm: number;
    ccEnthalpy: number;
    sChar: string;
    sigma: number;
    pi: number;
    pKa: string;
    highlight: string;
  }
> = {
  ethane: {
    formula: 'C₂H₆',
    name: 'Ethane (Alkane)',
    hybrid: 'sp³',
    ccLengthPm: 154,
    chLengthPm: 110,
    ccEnthalpy: 348,
    sChar: '25%',
    sigma: 7,
    pi: 0,
    pKa: '~50',
    highlight: 'Cylindrical C–C σ bond rotates freely (staggered/eclipsed conformations).',
  },
  ethene: {
    formula: 'C₂H₄',
    name: 'Ethene (Alkene)',
    hybrid: 'sp²',
    ccLengthPm: 134,
    chLengthPm: 108,
    ccEnthalpy: 614,
    sChar: '33.3%',
    sigma: 5,
    pi: 1,
    pKa: '~44',
    highlight: 'One perpendicular pπ–pπ bond locks all 6 atoms coplanar and allows cis–trans isomerism.',
  },
  ethyne: {
    formula: 'C₂H₂',
    name: 'Ethyne (Alkyne)',
    hybrid: 'sp',
    ccLengthPm: 120,
    chLengthPm: 106,
    ccEnthalpy: 839,
    sChar: '50%',
    sigma: 3,
    pi: 2,
    pKa: '~25',
    highlight: 'Two orthogonal π bonds make C≡C shortest; 50% s-character renders terminal ≡C–H mildly acidic!',
  },
};

export const Module12Hydrocarbons: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [hcId, setHcId] = useState<HydrocarbonId>('ethene');

  const struct = useMemo(() => HYDROCARBON_3D_STRUCTURES[hcId], [hcId]);
  const metrics = HYDROCARBON_METRICS[hcId];

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Carbon’s versatility across all of organic chemistry rests on switching seamlessly among{' '}
          <InlineMath math={String.raw`sp^3`} /> (single-bonded tetrahedral chains),{' '}
          <InlineMath math={String.raw`sp^2`} /> (planar double bonds), and{' '}
          <InlineMath math={String.raw`sp`} /> (linear triple bonds). Every step toward higher{' '}
          <InlineMath math={String.raw`s`} />-character simultaneously shrinks bond lengths, boosts
          carbon–carbon bond strength, and pulls the <InlineMath math={String.raw`\text{C–H}`} />{' '}
          bonding electrons closer to carbon—raising carbon’s effective electronegativity (
          <InlineMath math={String.raw`\chi_{sp} \approx 3.29 > \chi_{sp^2} \approx 2.75 > \chi_{sp^3} \approx 2.48`} />).
        </p>
      </section>

      {/* Interactive Lab 12 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Hexagon className="w-3.5 h-3.5" />
              Interactive Laboratory 12
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Hydrocarbon Structure, Hybridisation & π-Bond Explorer
            </h3>
          </div>
          <div className="flex gap-1.5">
            {(['ethane', 'ethene', 'ethyne'] as HydrocarbonId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setHcId(id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  hcId === id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {HYDROCARBON_METRICS[id].formula} ({HYDROCARBON_METRICS[id].hybrid})
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <Molecule3DViewport structure={struct} heightClass="h-[310px]" />
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-4 space-y-2">
              <div className="text-base font-bold text-white">{metrics.name}</div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Carbon Hybridisation</div>
                  <div className="font-mono font-bold text-amber-300">{metrics.hybrid} ({metrics.sChar} s)</div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Total σ / π Bonds</div>
                  <div className="font-mono font-bold text-cyan-300">{metrics.sigma} σ, {metrics.pi} π</div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">C–C Length / Energy</div>
                  <div className="font-mono font-bold text-white">{metrics.ccLengthPm} pm · {metrics.ccEnthalpy} kJ/mol</div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">C–H Length / pKa</div>
                  <div className="font-mono font-bold text-emerald-300">{metrics.chLengthPm} pm · pKa {metrics.pKa}</div>
                </div>
              </div>
              <p className="text-white/80 pt-2 border-t border-white/10">{metrics.highlight}</p>
            </div>
          </div>
        </div>

        {/* Multi-carbon hybridisation challenge table */}
        <div className="rounded-xl bg-[#060916] border border-white/10 p-4 space-y-2 text-xs">
          <div className="font-bold text-cyan-300">Mixed-Hybridisation Carbon Chains (IAT Pattern)</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-lg bg-white/[0.03] p-3">
              <div className="font-mono font-bold text-white">Propene: CH₃–CH=CH₂</div>
              <p className="text-white/70 mt-1">C1(CH₂) = sp², C2(CH) = sp², C3(CH₃) = sp³ → 8 σ, 1 π.</p>
            </div>
            <div className="rounded-lg bg-white/[0.03] p-3">
              <div className="font-mono font-bold text-white">Allene: CH₂=C=CH₂</div>
              <p className="text-white/70 mt-1">Terminal carbons = sp², central = sp! Its two π bonds are orthogonal, making the two CH₂ planes perpendicular (non-planar molecule)!</p>
            </div>
            <div className="rounded-lg bg-white/[0.03] p-3">
              <div className="font-mono font-bold text-white">Acetonitrile: CH₃–C≡N</div>
              <p className="text-white/70 mt-1">Methyl C = sp³, nitrile C = sp, N = sp → 5 σ, 2 π.</p>
            </div>
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Increasing s-character from ethane (sp³, 25%) to ethene (sp², 33.3%) to ethyne (sp, 50%) contracts both C–C and C–H bonds, locks π geometries into planar or perpendicular planes, and increases terminal C–H acidity."
      />
    </article>
  );
};
