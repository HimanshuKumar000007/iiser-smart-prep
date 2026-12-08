import React, { useState } from 'react';
import { Factory } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type Lab7Mode = 'complexes' | 'catalysis' | 'interstitial' | 'alloys';

const COMPLEX_CARDS = [
  { formula: '[Fe(CN)₆]⁴⁻', metal: 'Fe²⁺ (d⁶)', geom: 'Octahedral', note: 'Low-spin diamagnetic ferrocyanide complex; strongly bound CN⁻ ligands.' },
  { formula: '[Fe(CN)₆]³⁻', metal: 'Fe³⁺ (d⁵)', geom: 'Octahedral', note: 'Low-spin paramagnetic ferricyanide (1 unpaired e⁻).' },
  { formula: '[Cu(NH₃)₄(H₂O)₂]²⁺', metal: 'Cu²⁺ (d⁹)', geom: 'Distorted Octahedral', note: 'Deep royal-blue tetraammine complex; Jahn–Teller elongation.' },
  { formula: '[Co(NH₃)₆]³⁺', metal: 'Co³⁺ (d⁶)', geom: 'Octahedral', note: 'Ammonia stabilizes Co(+3) strongly against water oxidation.' },
];

export const Module07GeneralChemistry: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [mode, setMode] = useState<Lab7Mode>('catalysis');

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Beyond magnetic and optical signatures, transition metals excel at four interconnected
          chemical and materials roles: forming stable <strong>coordination complexes</strong>,
          catalyzing chemical reactions, trapping small nonmetals in{' '}
          <strong>interstitial compounds</strong>, and blending into <strong>alloys</strong>. Notice
          how every one of these capabilities traces back to compact cationic size, high charge
          density, accessible oxidation states, and partially filled{' '}
          <InlineMath math={String.raw`(n-1)d`} /> bands!
        </p>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Factory className="w-3.5 h-3.5" />
              Interactive Laboratory 07
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Transition Metal Chemistry &amp; Materials Laboratory
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['complexes', 'Complexes'],
                ['catalysis', 'Catalysis Profile'],
                ['interstitial', 'Interstitial Lattice'],
                ['alloys', 'Substitutional Alloys'],
              ] as [Lab7Mode, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setMode(k)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  mode === k
                    ? 'bg-amber-500 text-black border-amber-400 font-bold'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#060916] rounded-2xl border border-white/10 p-4 sm:p-5">
          {mode === 'complexes' && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-white/85">
                Transition-metal cations combine <strong>comparatively small ionic radius</strong>,{' '}
                <strong>high positive charge</strong>, and <strong>energetically accessible valence
                orbitals</strong> capable of accepting ligand lone pairs and participating in
                metal–ligand bonding.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMPLEX_CARDS.map((c) => (
                  <div key={c.formula} className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 text-xs space-y-1">
                    <div className="text-sm font-mono font-bold text-cyan-300">{c.formula}</div>
                    <div className="font-mono text-amber-300">{c.metal} · {c.geom}</div>
                    <p className="text-white/75">{c.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mode === 'catalysis' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7">
                <svg viewBox="0 0 380 185" className="w-full max-w-lg mx-auto">
                  <line x1="30" y1="155" x2="355" y2="155" stroke="#475569" strokeWidth="1.2" />
                  <line x1="30" y1="20" x2="30" y2="155" stroke="#475569" strokeWidth="1.2" />
                  {/* Uncatalyzed curve */}
                  <path
                    d="M 45 100 Q 175 5 330 130"
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="2.4"
                    strokeDasharray="5 4"
                  />
                  {/* Catalyzed double-humped pathway */}
                  <path
                    d="M 45 100 Q 115 48 175 88 Q 240 52 330 130"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.8"
                  />
                  <text x="175" y="22" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily="monospace">
                    Uncatalyzed Ea (high barrier)
                  </text>
                  <text x="175" y="106" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
                    Intermediate (e.g. VO₂ / surface adduct)
                  </text>
                  <text x="330" y="144" textAnchor="end" fill="#34d399" fontSize="9.5" fontFamily="monospace">
                    ΔH &amp; K_eq unchanged!
                  </text>
                </svg>
              </div>
              <div className="lg:col-span-5 text-xs space-y-2">
                <div className="font-bold text-cyan-300 text-sm">Key Industrial &amp; Redox Catalysts</div>
                <ul className="space-y-1.5 text-white/80">
                  <li><strong>Fe-based:</strong> Haber ammonia synthesis (<InlineMath math={String.raw`\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3`} />).</li>
                  <li><strong>V₂O₅:</strong> Contact process (<InlineMath math={String.raw`\text{SO}_2 \to \text{SO}_3`} /> via V(V) ↔ V(IV) redox shuttle).</li>
                  <li><strong>Ni / Pd / Pt:</strong> Alkene hydrogenation &amp; automotive catalytic converters.</li>
                  <li><strong>MnO₂:</strong> Accelerates <InlineMath math={String.raw`\text{H}_2\text{O}_2`} /> disproportionation.</li>
                </ul>
              </div>
            </div>
          )}

          {mode === 'interstitial' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-6">
                <svg viewBox="0 0 260 170" className="w-full max-w-xs mx-auto">
                  {[60, 120, 180].map((cx) =>
                    [50, 110].map((cy) => (
                      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="24" fill="#38bdf8" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="1.8" />
                    ))
                  )}
                  <circle cx="90" cy="80" r="8.5" fill="#fbbf24" />
                  <circle cx="150" cy="80" r="8.5" fill="#fbbf24" />
                  <text x="130" y="155" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace">
                    Small C / N / H inside metallic lattice voids
                  </text>
                </svg>
              </div>
              <div className="md:col-span-6 text-xs space-y-2">
                <div className="font-bold text-amber-300 text-sm">Interstitial Compounds (TiC, Mn₄N, Fe₃H, VH₀.₅₆)</div>
                <p className="text-white/80">
                  Small nonmetal atoms (H, B, C, N) sit inside lattice voids of host transition metals,
                  often forming non-stoichiometric materials characterized by <strong>high melting
                  points</strong>, <strong>extreme hardness</strong> (comparable to diamond in WC/TiC),
                  <strong>chemical inertness</strong>, and <strong>retained metallic conductivity</strong>.
                </p>
              </div>
            </div>
          )}

          {mode === 'alloys' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-6">
                <svg viewBox="0 0 260 170" className="w-full max-w-xs mx-auto">
                  {[60, 120, 180].map((cx, ix) =>
                    [50, 110].map((cy, iy) => {
                      const isSolute = (ix === 1 && iy === 0) || (ix === 2 && iy === 1);
                      return (
                        <circle
                          key={`${cx}-${cy}`}
                          cx={cx}
                          cy={cy}
                          r={isSolute ? 22 : 24}
                          fill={isSolute ? '#34d399' : '#38bdf8'}
                          fillOpacity="0.25"
                          stroke={isSolute ? '#34d399' : '#38bdf8'}
                          strokeWidth="1.8"
                        />
                      );
                    })
                  )}
                  <text x="130" y="155" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily="monospace">
                    Substitutional alloy (~15% atomic-radius compatibility)
                  </text>
                </svg>
              </div>
              <div className="md:col-span-6 text-xs space-y-2">
                <div className="font-bold text-emerald-300 text-sm">Alloys (Brass, Bronze, Stainless Steel)</div>
                <p className="text-white/80">
                  Because transition metals share closely matched metallic radii across each row (within
                  roughly 15%), atoms of Cr, Ni, V, W, or Zn readily substitute into host Fe or Cu
                  lattices—disrupting slip planes to make alloys harder and corrosion-resistant (e.g.
                  Cr/Ni in stainless steel, Zn in brass, Sn in bronze).
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Transition metals bridge homogeneous catalysis (multiple accessible oxidation states), heterogeneous catalysis (d-band surface adsorption lowering Ea without shifting Keq), interstitial void chemistry, and solid-solution alloying."
      />
    </article>
  );
};
