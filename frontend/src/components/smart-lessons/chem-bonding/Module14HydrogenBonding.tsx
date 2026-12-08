import React, { useState } from 'react';
import { Droplets } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { HYDRIDE_BOILING_SERIES } from './bondingEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type NetworkMode = 'h2o_3d' | 'hf_chain' | 'nitrophenol' | 'dna_ice';

export const Module14HydrogenBonding: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [visibleGroups, setVisibleGroups] = useState<Record<string, boolean>>({
    group14: true,
    group15: true,
    group16: true,
    group17: true,
  });
  const [networkMode, setNetworkMode] = useState<NetworkMode>('h2o_3d');

  const toggleGroup = (g: string) =>
    setVisibleGroups((prev) => ({ ...prev, [g]: !prev[g] }));

  const xForPeriod = (p: number) => 60 + (p - 2) * 115;
  const yForTemp = (k: number) => 210 - ((k - 100) / 300) * 180;

  const seriesStyle = [
    { key: 'group16', label: 'Group 16 (H₂O..H₂Te)', color: '#38bdf8' },
    { key: 'group17', label: 'Group 17 (HF..HI)', color: '#fbbf24' },
    { key: 'group15', label: 'Group 15 (NH₃..SbH₃)', color: '#a78bfa' },
    { key: 'group14', label: 'Group 14 (CH₄..SnH₄)', color: '#94a3b8' },
  ] as const;

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          When hydrogen is covalently attached to a very small, strongly electronegative atom (
          <InlineMath math={String.raw`\text{N},\ \text{O},\ \text{F}`} />), its single electron
          cloud is stripped away toward the partner, leaving a tiny, concentrated{' '}
          <InlineMath math={String.raw`\delta^+`} /> proton core. That exposed proton strongly
          attracts an electron lone pair on a nearby electronegative atom—forming a directional{' '}
          <strong>hydrogen bond</strong> (<InlineMath math={String.raw`10\text{ to }40\text{ kJ mol}^{-1}`} />,
          mostly electrostatic dipole attraction plus minor orbital charge transfer, roughly{' '}
          <InlineMath math={String.raw`\sim 10\%`} /> as strong as a covalent bond yet far stronger
          than dispersion forces).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-1.5">
            <div className="font-bold text-cyan-300">Intermolecular H-Bonding</div>
            <p className="text-white/85">
              Connects <strong>different molecules</strong> into chains, dimers, or 3D networks (e.g.{' '}
              <InlineMath math={String.raw`\text{H}_2\text{O},\ \text{HF},\ \text{NH}_3`} />,
              carboxylic acid dimers, <em>p</em>-nitrophenol). Dramatically elevates boiling point,
              viscosity, enthalpy of vaporization, and water solubility!
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5 space-y-1.5">
            <div className="font-bold text-amber-300">Intramolecular H-Bonding</div>
            <p className="text-white/85">
              Binds a donor and acceptor <strong>within the same molecule</strong> into a stable
              5- or 6-membered chelate ring (e.g. <em>o</em>-nitrophenol, salicylaldehyde). By
              satisfying H-bonding internally, molecules interact weakly with neighbors—making{' '}
              <em>o</em>-nitrophenol steam-volatile with a much lower boiling point!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 14 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5" />
            Interactive Laboratory 14
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Hydride Boiling-Point Anomaly & Hydrogen Bond Network Simulator
          </h3>
        </div>

        {/* Toggle Group Lines */}
        <div className="flex flex-wrap gap-1.5">
          {seriesStyle.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => toggleGroup(s.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer flex items-center gap-1.5 ${
                visibleGroups[s.key]
                  ? 'bg-white/10 text-white border-white/25'
                  : 'bg-white/[0.02] text-white/40 border-white/10'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              {s.label}
            </button>
          ))}
        </div>

        <div className="bg-[#060916] rounded-2xl border border-white/10 p-4 space-y-3">
          <svg viewBox="0 0 460 245" className="w-full max-w-2xl mx-auto">
            {/* Horizontal T guides */}
            {[150, 200, 250, 300, 350].map((temp) => {
              const y = yForTemp(temp);
              return (
                <g key={temp}>
                  <line x1="48" y1={y} x2="435" y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                  <text x="42" y={y + 3} textAnchor="end" fill="#64748b" fontSize="9.5" fontFamily="monospace">
                    {temp} K
                  </text>
                </g>
              );
            })}
            {/* Period axis */}
            {[2, 3, 4, 5].map((p) => (
              <text key={p} x={xForPeriod(p)} y="232" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Period {p}
              </text>
            ))}

            {seriesStyle.map((s) => {
              if (!visibleGroups[s.key]) return null;
              const pts = HYDRIDE_BOILING_SERIES[s.key];
              const d = pts
                .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xForPeriod(pt.period)} ${yForTemp(pt.boilingPointK)}`)
                .join(' ');
              return (
                <g key={s.key}>
                  <path d={d} fill="none" stroke={s.color} strokeWidth="2.4" />
                  {pts.map((pt) => {
                    const x = xForPeriod(pt.period);
                    const y = yForTemp(pt.boilingPointK);
                    return (
                      <g key={pt.formula}>
                        <circle
                          cx={x}
                          cy={y}
                          r={pt.hBonded ? 5.5 : 4}
                          fill={pt.hBonded ? '#f43f5e' : s.color}
                          stroke="#060916"
                          strokeWidth="1.5"
                        />
                        <text
                          x={x + 7}
                          y={y - 5}
                          fill={pt.hBonded ? '#fda4af' : s.color}
                          fontSize="9.5"
                          fontWeight={pt.hBonded ? '700' : '500'}
                          fontFamily="monospace"
                        >
                          {pt.formula} ({Math.round(pt.boilingPointK)}K)
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Network Mode Switcher */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['h2o_3d', 'H₂O (4 H-Bonds/mol) vs HF'],
                ['hf_chain', 'HF Zigzag & [HF₂]⁻ Anion'],
                ['nitrophenol', 'o- vs p-Nitrophenol'],
                ['dna_ice', 'Ice Cage Density & DNA'],
              ] as [NetworkMode, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setNetworkMode(k)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  networkMode === k
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#060916] border border-white/10 p-4 text-sm text-white/85">
            {networkMode === 'h2o_3d' && (
              <p>
                <strong className="text-cyan-300">Why does H₂O (373 K) boil 80 K higher than HF (293 K)?</strong>{' '}
                Although a single <InlineMath math={String.raw`\text{F–H}\cdots\text{F}`} /> bond is
                stronger than <InlineMath math={String.raw`\text{O–H}\cdots\text{O}`} />, each HF
                molecule has only 1 hydrogen atom and forms 2 H-bonds on average (linear chains that
                persist even as oligomers in vapor). Each <InlineMath math={String.raw`\text{H}_2\text{O}`} />{' '}
                molecule has <strong>2 H donors + 2 O lone pairs</strong>, building up to{' '}
                <strong>4 hydrogen bonds per molecule</strong> in a continuous 3D tetrahedral network!
              </p>
            )}
            {networkMode === 'hf_chain' && (
              <p>
                <strong className="text-amber-300">HF Zigzag Chains & KHF₂:</strong> Solid HF forms
                bent zigzag chains (<InlineMath math={String.raw`\angle \text{F–H}\cdots\text{F} \approx 180^\circ`} />
                ), and in <InlineMath math={String.raw`\text{KHF}_2`} /> the bifluoride ion{' '}
                <InlineMath math={String.raw`[\text{F–H–F}]^-`} /> forms an unusually short,
                symmetrical centered hydrogen bond (<InlineMath math={String.raw`\sim 160\text{ kJ mol}^{-1}`} />)—that
                is why <InlineMath math={String.raw`\text{KHCl}_2`} /> does not form cleanly!
              </p>
            )}
            {networkMode === 'nitrophenol' && (
              <p>
                <strong className="text-emerald-300">Steam Distillation Separation:</strong> In{' '}
                <em>o</em>-nitrophenol, adjacent <InlineMath math={String.raw`-\text{OH}`} /> and{' '}
                <InlineMath math={String.raw`-\text{NO}_2`} /> form a 6-membered intramolecular
                H-bond ring—no cross-molecular polymer forms, so it boils lower and steam-distills
                first. In <em>p</em>-nitrophenol, opposite groups only form intermolecular chains,
                raising its boiling point and water solubility!
              </p>
            )}
            {networkMode === 'dna_ice' && (
              <p>
                <strong className="text-violet-300">Ice Cage & Biological Structure:</strong> Every{' '}
                <InlineMath math={String.raw`\text{H}_2\text{O}`} /> in hexagonal ice coordinates
                tetrahedrally to 4 neighbors, leaving wide hexagonal open channels that lower solid
                density (<InlineMath math={String.raw`0.917\text{ g cm}^{-3} < 1.00`} />) so lakes
                freeze from the top down! In biology, <InlineMath math={String.raw`\text{A=T}`} />{' '}
                (2 H-bonds) and <InlineMath math={String.raw`\text{G}\equiv\text{C}`} /> (3 H-bonds)
                hold DNA’s double helix together cleanly yet reversibly during replication.
              </p>
            )}
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={13}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Hydrogen bonding between H(δ+) and N, O, or F explains the anomalously high boiling points of NH₃, HF, and especially 4-coordinate H₂O, distinguishes steam-volatile ortho-chelates from associated para isomers, lowers ice density, and stabilizes biomolecular helices."
      />
    </article>
  );
};
