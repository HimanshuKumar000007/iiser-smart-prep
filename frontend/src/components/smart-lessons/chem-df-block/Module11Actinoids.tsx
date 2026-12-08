import React, { useMemo, useState } from 'react';
import { Atom, Radiation } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { ACTINOID_SERIES, LANTHANOID_SERIES } from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module11Actinoids: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [idx, setIdx] = useState<number>(3); // U / Nd pair by default

  const ln = LANTHANOID_SERIES[idx] ?? LANTHANOID_SERIES[3];
  const an = ACTINOID_SERIES[idx] ?? ACTINOID_SERIES[3];

  const anPathSegments = useMemo(() => {
    const segs: string[] = [];
    let curr = '';
    ACTINOID_SERIES.forEach((a, i) => {
      if (a.an3RadiusPmCN6 === null) {
        if (curr) segs.push(curr);
        curr = '';
      } else {
        const x = 48 + i * 25.5;
        const y = 165 - ((a.an3RadiusPmCN6 - 84) / (115 - 84)) * 135;
        curr += `${curr === '' ? 'M' : ' L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }
    });
    if (curr) segs.push(curr);
    return segs;
  }, []);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          In Period 7, the fifteen elements from Actinium (<InlineMath math={String.raw`Z=89`} />) to
          Lawrencium (<InlineMath math={String.raw`Z=103`} />) constitute the{' '}
          <strong>actinoids</strong>, broadly involving the inner{' '}
          <InlineMath math={String.raw`5f`} /> subshell (<InlineMath math={String.raw`[\text{Rn}]\,5f^{0\text{–}14}6d^{0\text{–}1}7s^2`} />{' '}
          as a series guideline, with individual ground-state deviations such as{' '}
          <InlineMath math={String.raw`\text{Th}\ (6d^2 7s^2)`} /> and relativistic{' '}
          <InlineMath math={String.raw`\text{Lr}\ (5f^{14}7s^2 7p^1)`} />). Every single actinoid is{' '}
          <strong>radioactive</strong>: early members (<InlineMath math={String.raw`\text{Th, Pa, U}`} />)
          occur naturally with very long half-lives, while transuranium elements (<InlineMath math={String.raw`\text{Np}\to\text{Lr}`} />)
          are predominantly synthetic with progressively shorter half-lives.
        </p>

        <div className="rounded-2xl border border-orange-500/25 bg-orange-500/[0.05] p-5 text-sm space-y-2">
          <div className="flex items-center gap-2 font-bold text-orange-300">
            <Radiation className="w-4 h-4 shrink-0" />
            Why Do Early Actinoids Show Far Wider Oxidation States Than Lanthanoids?
          </div>
          <p className="text-white/85">
            For <InlineMath math={String.raw`4f`} /> lanthanoids, the <InlineMath math={String.raw`4f`} />{' '}
            orbitals sit well inside <InlineMath math={String.raw`5d`} /> and <InlineMath math={String.raw`6s`} />.
            In the early actinoids (<InlineMath math={String.raw`\text{Th, Pa, U, Np, Pu}`} />), the{' '}
            <strong><InlineMath math={String.raw`5f,\ 6d,`} /> and <InlineMath math={String.raw`7s`} />{' '}
            subshells lie closely degenerate in energy</strong> and <InlineMath math={String.raw`5f`} />{' '}
            lobes extend further outward—enabling stronger covalent bonding (such as linear{' '}
            <InlineMath math={String.raw`\text{UO}_2^{2+}`} />) and rich oxidation states up to{' '}
            <strong><InlineMath math={String.raw`+6`} /> and <InlineMath math={String.raw`+7`} /></strong>{' '}
            (<InlineMath math={String.raw`\text{Np, Pu}`} />) before settling back toward predominantly{' '}
            <InlineMath math={String.raw`+3`} /> in heavier actinoids!
          </p>
        </div>

        <BlockMath
          math={String.raw`\text{Comparable An}^{3+}\text{ contraction: } 5f\text{ shielding is even weaker than }4f\text{ shielding across }Z=89\text{–}98.`}
        />
      </section>

      {/* Interactive Lab 11 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Atom className="w-3.5 h-3.5" />
            Interactive Laboratory 11
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Lanthanoid (4f) vs Actinoid (5f) Side-by-Side Comparison Studio
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ACTINOID_SERIES.map((a, i) => (
            <button
              key={a.symbol}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                idx === i
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {LANTHANOID_SERIES[i].symbol} / {a.symbol}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#060916] rounded-2xl border border-white/10 p-4 text-xs">
          <div className="rounded-xl bg-fuchsia-500/[0.06] border border-fuchsia-400/30 p-4 space-y-1.5">
            <div className="text-sm font-bold text-fuchsia-200 font-mono">
              4f Series · {ln.symbol} ({ln.name}, Z={ln.z})
            </div>
            <div className="font-mono text-white">Config: {ln.neutralConfig}</div>
            <div className="font-mono text-cyan-300">
              Ox States: {ln.commonOxStates.map((o) => `+${o}`).join(', ')}
            </div>
            <div className="font-mono text-white/80">
              Shannon CN=6 M³⁺ Radius: {ln.ln3RadiusPmCN6.toFixed(1)} pm
            </div>
            <p className="text-white/75 pt-1">{ln.specialNote}</p>
          </div>

          <div className="rounded-xl bg-orange-500/[0.06] border border-orange-400/30 p-4 space-y-1.5">
            <div className="text-sm font-bold text-orange-200 font-mono">
              5f Series · {an.symbol} ({an.name}, Z={an.z})
            </div>
            <div className="font-mono text-white">Config: {an.neutralConfig}</div>
            <div className="font-mono text-amber-300">
              Ox States: {an.commonOxStates.map((o) => `+${o}`).join(', ')} (max +{an.maxEstablishedOx})
            </div>
            <div className="font-mono text-white/80">
              Shannon CN=6 M³⁺ Radius:{' '}
              {an.an3RadiusPmCN6 !== null ? `${an.an3RadiusPmCN6.toFixed(1)} pm` : 'Unavailable (short-lived / non-standard +3)'}
            </div>
            <p className="text-white/75 pt-1">{an.note}</p>
          </div>
        </div>

        {/* Dual Contraction Graph (missing An3+ points explicitly omitted) */}
        <div className="bg-[#060916] rounded-2xl border border-white/10 p-4 space-y-2">
          <div className="text-xs font-mono text-white/65">
            Comparable M³⁺ Ionic Radii (Shannon CN=6, pm): Lanthanoids (magenta) vs Available Actinoids (orange — missing late/Th³⁺ points left unplotted)
          </div>
          <svg viewBox="0 0 430 195" className="w-full">
            <line x1="36" y1="20" x2="36" y2="165" stroke="#475569" strokeWidth="1.2" />
            <line x1="36" y1="165" x2="415" y2="165" stroke="#475569" strokeWidth="1.2" />
            <text x="30" y="34" textAnchor="end" fill="#64748b" fontSize="9" fontFamily="monospace">115</text>
            <text x="30" y="162" textAnchor="end" fill="#64748b" fontSize="9" fontFamily="monospace">84</text>

            {/* Ln curve */}
            <path
              d={LANTHANOID_SERIES.map((l, i) => {
                const x = 48 + i * 25.5;
                const y = 165 - ((l.ln3RadiusPmCN6 - 84) / (115 - 84)) * 135;
                return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
              }).join(' ')}
              fill="none"
              stroke="#e879f9"
              strokeWidth="2.2"
            />
            {/* An available segments */}
            {anPathSegments.map((d, k) => (
              <path key={k} d={d} fill="none" stroke="#fb923c" strokeWidth="2.2" />
            ))}
            {ACTINOID_SERIES.map((a, i) => {
              const x = 48 + i * 25.5;
              const yA = a.an3RadiusPmCN6 !== null ? 165 - ((a.an3RadiusPmCN6 - 84) / (115 - 84)) * 135 : null;
              return (
                <g key={a.symbol} onClick={() => setIdx(i)} className="cursor-pointer">
                  {yA !== null && (
                    <circle cx={x} cy={yA} r={idx === i ? 5 : 3.2} fill="#fb923c" />
                  )}
                  <text x={x} y="180" textAnchor="middle" fill={idx === i ? '#fbbf24' : '#94a3b8'} fontSize="8" fontFamily="monospace">
                    {a.symbol}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-3">Property</th>
                <th className="py-2 px-3 text-fuchsia-300">Lanthanoids (4f)</th>
                <th className="py-2 px-3 text-orange-300">Actinoids (5f)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr><td className="py-2 px-3 font-semibold text-white">Oxidation States</td><td className="py-2 px-3">+3 dominant; limited +2/+4</td><td className="py-2 px-3">+3 common, plus +4, +5, +6, +7 in early members</td></tr>
              <tr><td className="py-2 px-3 font-semibold text-white">Orbital Shielding</td><td className="py-2 px-3">4f tightly shielded; largely ionic</td><td className="py-2 px-3">5f less shielded; greater covalent &amp; oxocation tendency</td></tr>
              <tr><td className="py-2 px-3 font-semibold text-white">Radioactivity</td><td className="py-2 px-3">Only Pm is radioactive</td><td className="py-2 px-3">All 15 actinoids are radioactive</td></tr>
              <tr><td className="py-2 px-3 font-semibold text-white">Complex Tendency</td><td className="py-2 px-3">Moderate (hard Lewis acids)</td><td className="py-2 px-3">Stronger tendency for complexation &amp; oxoanions</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="All actinoids are radioactive, and small energy gaps among 5f, 6d, and 7s orbitals allow broader oxidation-state diversity (+3 up to +7) and stronger covalent bonding in early actinoids compared with the deeply shielded +3 lanthanoids."
      />
    </article>
  );
};
