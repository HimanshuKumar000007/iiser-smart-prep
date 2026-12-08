import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, ShieldAlert } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { Coordination3DViewport, CoordSiteVisual } from './Coordination3DViewport';
import { METAL_CARBONYL_DB, OCTAHEDRAL_SITES, TETRAHEDRAL_SITES } from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module11MetalCarbonyls: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [carbonylId, setCarbonylId] = useState<string>('Ni(CO)4');
  const [bondLayer, setBondLayer] = useState<'sigma' | 'pi' | 'synergic'>('synergic');

  const item = useMemo(
    () => METAL_CARBONYL_DB.find((m) => m.id === carbonylId) ?? METAL_CARBONYL_DB[0],
    [carbonylId]
  );

  const sites: CoordSiteVisual[] = useMemo(() => {
    const tbp: { x: number; y: number; z: number }[] = [
      { x: 0, y: 1.15, z: 0 },
      { x: 0, y: -1.15, z: 0 },
      { x: 1.15, y: 0, z: 0 },
      { x: -0.575, y: 0, z: 0.996 },
      { x: -0.575, y: 0, z: -0.996 },
    ];
    const coords =
      item.id === 'Ni(CO)4'
        ? TETRAHEDRAL_SITES.map((v) => ({ x: v.x * 1.25, y: v.y * 1.25, z: v.z * 1.25 }))
        : item.id === 'Fe(CO)5'
          ? tbp
          : OCTAHEDRAL_SITES.map((v) => ({ x: v.x * 1.25, y: v.y * 1.25, z: v.z * 1.25 }));

    return coords.map((p) => ({ label: 'CO', color: '#38bdf8', pos: p }));
  }, [item.id]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Neutral carbon monoxide (<InlineMath math={String.raw`\text{CO}`} />) sits at the very
          top of the spectrochemical series and stabilizes transition metals in remarkably low or{' '}
          <strong>zero formal oxidation states</strong>—forming homoleptic carbonyls such as{' '}
          <InlineMath math={String.raw`\text{Ni(CO)}_4`} />,{' '}
          <InlineMath math={String.raw`\text{Fe(CO)}_5`} />, and{' '}
          <InlineMath math={String.raw`\text{Cr(CO)}_6`} />. Why does a weak Lewis base like CO
          bind transition metals so tightly? Through <strong>synergic bonding</strong>!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">1. σ Donation (CO → Metal)</div>
            <p className="text-white/85">
              CO donates the occupied lone-pair orbital on its <strong>carbon atom</strong> head-on
              into a vacant metal hybrid orbital (<InlineMath math={String.raw`\text{CO} \to \text{M}`} />),
              creating a covalent <InlineMath math={String.raw`\text{M–C}\ \sigma`} /> bond.
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">2. π Back-Donation (Metal → CO π*)</div>
            <p className="text-white/85">
              Filled metal <InlineMath math={String.raw`d`} /> orbitals overlap sideways with empty{' '}
              <strong>antibonding <InlineMath math={String.raw`\pi^*`} /> orbitals</strong> on CO (
              <InlineMath math={String.raw`\text{M} \to \text{CO}(\pi^*)`} />). That relieves charge
              buildup on the metal, <strong>strengthens M–C</strong>, and populates C–O antibonding
              density—<strong>weakening the C–O bond</strong> and lowering{' '}
              <InlineMath math={String.raw`\nu_{\text{CO}}`} />!
            </p>
          </div>
        </div>

        <BlockMath
          math={String.raw`\text{EAN} = Z - x + 2n \qquad \text{(18 valence }e^-\text{ rule: } \text{Ni(CO)}_4: 28+8=36,\ \text{Fe(CO)}_5: 26+10=36,\ \text{Cr(CO)}_6: 24+12=36\text{)}`}
        />
      </section>

      {/* Interactive Lab 11 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Interactive Laboratory 11
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Metal Carbonyl Synergic Bonding &amp; Geometry Visualizer
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {METAL_CARBONYL_DB.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setCarbonylId(m.id)}
                className={`px-3 py-1.5 rounded-xl font-mono font-bold border cursor-pointer ${
                  carbonylId === m.id ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-white/80 border-white/10'
                }`}
              >
                {m.formula}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          {(
            [
              ['sigma', 'σ Donation Only (CO → M)'],
              ['pi', 'π Back-Donation Only (M → CO π*)'],
              ['synergic', 'Combined Synergic Reinforcement'],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setBondLayer(k)}
              className={`px-3 py-1 rounded-lg border cursor-pointer ${
                bondLayer === k ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : 'bg-white/5 text-white/75 border-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5">
            <Coordination3DViewport
              title={`${item.formula} · ${item.geometry}`}
              metalSymbol={item.metal}
              sites={sites}
              heightClass="h-[270px]"
            />
          </div>

          <div className="lg:col-span-7 space-y-3 bg-[#060916] rounded-2xl border border-white/10 p-4">
            <svg viewBox="0 0 380 155" className="w-full max-w-lg mx-auto">
              {/* Metal core + d lobes */}
              <circle cx="88" cy="78" r="18" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
              <text x="88" y="83" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="800" fontFamily="sans-serif">{item.metal}</text>

              {/* Carbonyl C≡O */}
              <circle cx="240" cy="78" r="14" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
              <text x="240" y="82" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">C</text>
              <circle cx="315" cy="78" r="14" fill="#0f172a" stroke="#f87171" strokeWidth="2" />
              <text x="315" y="82" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">O</text>
              <line x1="255" y1="73" x2="300" y2="73" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="255" y1="78" x2="300" y2="78" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="255" y1="83" x2="300" y2="83" stroke="#cbd5e1" strokeWidth="2" />

              {/* Sigma arrow CO -> M */}
              {(bondLayer === 'sigma' || bondLayer === 'synergic') && (
                <g>
                  <line x1="222" y1="78" x2="114" y2="78" stroke="#38bdf8" strokeWidth="3" />
                  <polygon points="110,78 122,73 122,83" fill="#38bdf8" />
                  <text x="168" y="69" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily="monospace">
                    σ donation (CO → M)
                  </text>
                </g>
              )}

              {/* Pi back-donation M -> CO pi* */}
              {(bondLayer === 'pi' || bondLayer === 'synergic') && (
                <g>
                  <path d="M 106 54 Q 168 20 232 50" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="4 3" />
                  <polygon points="236,52 224,45 229,55" fill="#fbbf24" />
                  <path d="M 106 102 Q 168 136 232 106" fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="4 3" />
                  <polygon points="236,104 224,111 229,101" fill="#fbbf24" />
                  <text x="168" y="18" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace">
                    π back-bonding: filled M(d) → empty CO(π*)
                  </text>
                </g>
              )}
            </svg>

            <div className="grid grid-cols-3 gap-2 text-xs font-mono">
              <div className="rounded-lg bg-white/[0.03] p-2.5">
                <div className="text-slate-400">Oxidation State</div>
                <div className="text-white font-bold">0 ({item.metal}(0))</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] p-2.5">
                <div className="text-slate-400">Valence e⁻ / EAN</div>
                <div className="text-amber-300 font-bold">{item.valenceElectrons} e⁻ / {item.ean}</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] p-2.5">
                <div className="text-slate-400">Polyhedron</div>
                <div className="text-cyan-300 font-bold">{item.geometry}</div>
              </div>
            </div>
            <p className="text-xs text-white/75">{item.note}</p>
          </div>
        </div>

        <div className="text-[11px] text-rose-200/85 flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-300 shrink-0" />
          Note: Metal carbonyls such as Ni(CO)₄ are volatile and highly toxic; this visualizer is strictly theoretical and digital.
        </div>
      </section>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Metal carbonyls stabilize zero-valent metals via synergic σ donation (CO → M) coupled with π back-bonding (filled M d → CO π*), which strengthens M–C bonding while reducing C–O bond order—cleanly hitting 18 valence electrons (EAN = 36) in Ni(CO)₄, Fe(CO)₅, and Cr(CO)₆."
      />
    </article>
  );
};
