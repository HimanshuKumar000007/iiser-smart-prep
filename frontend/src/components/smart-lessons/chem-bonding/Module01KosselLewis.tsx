import React, { useMemo, useState } from 'react';
import { Atom, CheckCircle2, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { ELEMENT_BY_SYMBOL } from '../chem-periodic/elements118Data';
import { getElectronicConfiguration } from '../chem-atom-structure/atomEngine';
import {
  getAtomVisualColor,
  getMainGroupValenceElectrons,
  MODULE1_OCTET_QUIZ_SPECIES,
  OctetStatus,
} from './bondingEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

const DOT_ELEMENTS = ['H', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'P', 'S', 'Cl'];

const STATUS_BADGES: Record<OctetStatus, { label: string; cls: string }> = {
  'complete-octet': { label: 'Exact Octet (8e⁻)', cls: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300' },
  duplet: { label: 'Duplet (2e⁻)', cls: 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300' },
  'incomplete-octet': { label: 'Incomplete Octet (<8e⁻)', cls: 'bg-amber-500/15 border-amber-400/35 text-amber-300' },
  'expanded-valence': { label: 'Expanded Valence (>8e⁻)', cls: 'bg-violet-500/15 border-violet-400/35 text-violet-300' },
  'odd-electron': { label: 'Odd-Electron Radical', cls: 'bg-rose-500/15 border-rose-400/35 text-rose-300' },
};

function LewisDotElementSVG({ symbol }: { symbol: string }) {
  const valence = getMainGroupValenceElectrons(symbol);
  const color = getAtomVisualColor(symbol);
  // Place dots sequentially one on each side (N, E, S, W) then pair clockwise (He/Be exception still shown cleanly)
  const positions = [
    { x: 66, y: 24 }, // N1
    { x: 112, y: 66 }, // E1
    { x: 66, y: 112 }, // S1
    { x: 24, y: 66 }, // W1
    { x: 76, y: 24 }, // N2
    { x: 112, y: 76 }, // E2
    { x: 76, y: 112 }, // S2
    { x: 24, y: 76 }, // W2
  ];

  // Center single dots on sides with 1 electron
  const sideCounts = [0, 0, 0, 0];
  for (let i = 0; i < valence; i++) sideCounts[i % 4] += 1;

  const dots: { x: number; y: number }[] = [];
  if (sideCounts[0] === 1) dots.push({ x: 70, y: 24 });
  if (sideCounts[0] === 2) dots.push({ x: 63, y: 24 }, { x: 77, y: 24 });
  if (sideCounts[1] === 1) dots.push({ x: 116, y: 70 });
  if (sideCounts[1] === 2) dots.push({ x: 116, y: 63 }, { x: 116, y: 77 });
  if (sideCounts[2] === 1) dots.push({ x: 70, y: 116 });
  if (sideCounts[2] === 2) dots.push({ x: 63, y: 116 }, { x: 77, y: 116 });
  if (sideCounts[3] === 1) dots.push({ x: 24, y: 70 });
  if (sideCounts[3] === 2) dots.push({ x: 24, y: 63 }, { x: 24, y: 77 });

  return (
    <svg viewBox="0 0 140 140" className="w-36 h-36 mx-auto">
      <circle cx="70" cy="70" r="34" fill="#0d152d" stroke={color} strokeWidth="2" strokeDasharray="4 3" />
      <text
        x="70"
        y="76"
        textAnchor="middle"
        fill={color}
        fontSize="24"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {symbol}
      </text>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="4.2" fill="#fbbf24" />
      ))}
    </svg>
  );
}

export const Module01KosselLewis: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string>('N');
  const [filterMode, setFilterMode] = useState<'all' | OctetStatus>('all');

  const meta = useMemo(() => {
    const el = ELEMENT_BY_SYMBOL[selectedSymbol];
    const valence = getMainGroupValenceElectrons(selectedSymbol);
    const cfg = getElectronicConfiguration({ Z: el.z });
    const targetShell = el.z <= 2 ? 2 : 8;
    const isNoble = el.group === 18;
    const eToLose = valence <= 3 ? valence : null;
    const eToGain = !isNoble && valence >= 4 ? targetShell - valence : null;
    const typicalCovalency =
      selectedSymbol === 'H' ? 1 : isNoble ? 0 : Math.min(valence, 8 - valence);
    const shorthand = cfg.valid ? cfg.shorthandConfig : '';
    return { el, valence, shorthand, eToLose, eToGain, typicalCovalency, isNoble };
  }, [selectedSymbol]);

  const filteredSpecies = useMemo(() => {
    if (filterMode === 'all') return MODULE1_OCTET_QUIZ_SPECIES;
    return MODULE1_OCTET_QUIZ_SPECIES.filter((s) => s.category === filterMode);
  }, [filterMode]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Why do two hydrogen atoms spontaneously lock together into{' '}
          <InlineMath math={String.raw`\text{H}_2`} />, while two helium atoms bounce apart? In 1916,
          Walther Kössel and Gilbert N. Lewis gave the first electronic answer: atoms combine either
          by <strong>transferring electrons</strong> (forming ions) or by{' '}
          <strong>sharing electron pairs</strong> (forming covalent bonds) to reach an energetically
          favorable noble-gas valence shell—typically an <strong>octet of 8 valence electrons</strong>{' '}
          (or a <strong>duplet of 2</strong> for <InlineMath math={String.raw`\text{H}`} /> and{' '}
          <InlineMath math={String.raw`\text{Li}`} />).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Kössel’s Electrovalent Insights
            </div>
            <p className="text-sm">
              Highly electronegative halogens (<InlineMath math={String.raw`\text{F}, \text{Cl}`} />)
              and electropositive alkali/alkaline-earth metals (<InlineMath math={String.raw`\text{Na}, \text{Ca}`} />)
              sit on either side of the noble gases. Electron transfer yields{' '}
              <InlineMath math={String.raw`\text{Na}^+`} /> and <InlineMath math={String.raw`\text{Cl}^-`} />,
              stabilized by 3D electrostatic crystal attraction.
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Lewis’s Valence Kernel Model
            </div>
            <p className="text-sm">
              Lewis pictured an atom as an inner <strong>kernel</strong> (nucleus + core electrons)
              surrounded by an outer valence shell. Only the outer{' '}
              <InlineMath math={String.raw`ns`} /> and <InlineMath math={String.raw`np`} /> valence
              electrons are drawn as Lewis dots, and unpaired dots predict typical covalency before
              hybridisation.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 1 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Atom className="w-3.5 h-3.5" />
              Interactive Laboratory 01
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Lewis Electron Dot Explorer & Octet Classifier
            </h3>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-200 border border-indigo-500/25">
            Z = {meta.el.z} · Group {meta.el.group}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DOT_ELEMENTS.map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => setSelectedSymbol(sym)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                selectedSymbol === sym
                  ? 'bg-amber-500 text-black border-amber-400 shadow'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {sym}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-[#060916] rounded-2xl border border-white/10 p-4">
          <div className="md:col-span-4 flex flex-col items-center">
            <LewisDotElementSVG symbol={selectedSymbol} />
            <span className="text-xs text-white/60 mt-1">
              {meta.el.name} ({meta.valence} valence e⁻)
            </span>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">
                Electron Configuration
              </div>
              <div className="font-mono text-cyan-300 font-semibold mt-1">
                {meta.shorthand}
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">
                Normal Covalency
              </div>
              <div className="font-semibold text-white mt-1">
                {meta.isNoble
                  ? '0 (closed shell at ground state)'
                  : `${meta.typicalCovalency} covalent bond(s)`}
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 sm:col-span-2">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">
                Electrovalency & Ion Tendency
              </div>
              <div className="text-white/90 mt-1">
                {meta.isNoble ? (
                  'Already attains a closed valence shell (extremely high IE₁, endothermic ΔegH).'
                ) : selectedSymbol === 'H' ? (
                  '1 valence e⁻: shares 1 pair (HCl, H₂O), loses 1e⁻ (in polar acids), or gains 1e⁻ (H⁻ hydride).'
                ) : meta.eToLose !== null && meta.eToLose > 0 ? (
                  <>
                    Electropositive tendency: loses{' '}
                    <strong className="text-amber-300">{meta.eToLose}</strong> electron(s) to form{' '}
                    <span className="font-mono text-amber-200">
                      {selectedSymbol}
                      {meta.eToLose > 1 ? `${meta.eToLose}+` : '+'}
                    </span>{' '}
                    (or covalent sharing in BeCl₂ / BF₃).
                  </>
                ) : (
                  <>
                    Electronegative tendency: gains{' '}
                    <strong className="text-cyan-300">{meta.eToGain}</strong> electron(s) for an
                    octet (or shares {meta.typicalCovalency} electron pair(s)).
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Octet Exception Classifier */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-white/80">
              Octet Rule Benchmark Molecules
            </span>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  ['all', 'All'],
                  ['complete-octet', 'Octet'],
                  ['incomplete-octet', 'Incomplete'],
                  ['expanded-valence', 'Expanded'],
                  ['odd-electron', 'Odd e⁻'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterMode(key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border ${
                    filterMode === key
                      ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {filteredSpecies.map((sp) => {
              const badge = STATUS_BADGES[sp.category];
              return (
                <div
                  key={sp.formula}
                  className="rounded-xl bg-[#060916] border border-white/10 p-3 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white font-mono">{sp.formula}</span>
                    <span className="text-[11px] font-mono text-white/55">
                      {sp.central}: {sp.valenceCount}e⁻
                    </span>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border w-fit ${badge.cls}`}>
                    {badge.label}
                  </span>
                  <p className="text-xs text-white/65">{sp.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Limitations of the Octet Rule */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold text-white font-heading">
          Why the Octet Rule Has Three Classic Exceptions
        </h3>
        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-5 space-y-2.5 text-sm">
          <div className="flex items-center gap-2 font-bold text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Modern Quantum Chemistry Clarification on “Expanded Octets”
          </div>
          <p>
            1. <strong>Incomplete octet (<InlineMath math={String.raw`< 8e^-`} />):</strong>{' '}
            <InlineMath math={String.raw`\text{LiCl}`} />,{' '}
            <InlineMath math={String.raw`\text{BeH}_2`} />,{' '}
            <InlineMath math={String.raw`\text{BeCl}_2`} /> (4e⁻),{' '}
            <InlineMath math={String.raw`\text{BCl}_3`} />,{' '}
            <InlineMath math={String.raw`\text{BF}_3`} /> (6e⁻) act as electron-pair acceptors
            (Lewis acids).
          </p>
          <p>
            2. <strong>Odd-electron molecules:</strong>{' '}
            <InlineMath math={String.raw`\text{NO}`} /> (11 valence e⁻) and{' '}
            <InlineMath math={String.raw`\text{NO}_2`} /> (17 valence e⁻) cannot pair every electron.
          </p>
          <p>
            3. <strong>Expanded valence (<InlineMath math={String.raw`> 8e^-`} />):</strong> Species
            like <InlineMath math={String.raw`\text{PCl}_5`} />,{' '}
            <InlineMath math={String.raw`\text{SF}_6`} />,{' '}
            <InlineMath math={String.raw`\text{H}_2\text{SO}_4`} />, and{' '}
            <InlineMath math={String.raw`\text{XeF}_2`} /> are drawn with 10 or 12 electrons around
            the central atom in Lewis structures. Notice carefully: this does{' '}
            <strong>not</strong> prove significant promotion into high-energy outer{' '}
            <InlineMath math={String.raw`d`} /> orbitals; modern calculations show strongly polar
            charge-separated bonds and three-center four-electron (<InlineMath math={String.raw`3c\text{-}4e`} />)
            delocalization explain their stability while keeping <InlineMath math={String.raw`s/p`} />{' '}
            valence occupation dominant.
          </p>
          <p className="text-emerald-200/90 flex items-center gap-2 pt-1">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            Additionally, noble gases (<InlineMath math={String.raw`\text{Xe}`} />,{' '}
            <InlineMath math={String.raw`\text{Kr}`} />) are not strictly inert (<InlineMath math={String.raw`\text{XeF}_2`} />,{' '}
            <InlineMath math={String.raw`\text{XeOF}_4`} />), and Lewis theory gives{' '}
            <strong>no 3D bond angles or relative bond energies</strong>.
          </p>
        </div>

        <BlockMath math={String.raw`\text{Valence Electrons } N_v = \sum (\text{group valence e}^-) - (\text{net ionic charge})`} />
      </section>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="The Kössel–Lewis octet picture accurately accounts for stoichiometry and basic ionic vs covalent valencies, while its three breakdown regimes—electron-deficient, odd-electron, and hypervalent molecules—motivate formal charge, VSEPR geometry, and quantum orbital bonding."
      />
    </article>
  );
};
