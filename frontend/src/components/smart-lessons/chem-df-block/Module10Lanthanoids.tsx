import React, { useMemo, useState } from 'react';
import { TrendingDown, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  CONGENERS_4D_5D_COMPARE,
  LANTHANOID_SERIES,
  getTransitionIonConfiguration,
} from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

function buildFBoxes(fCount: number): (0 | 1 | 2)[] {
  const boxes: (0 | 1 | 2)[] = [0, 0, 0, 0, 0, 0, 0];
  let rem = Math.max(0, Math.min(14, fCount));
  for (let i = 0; i < 7 && rem > 0; i++) {
    boxes[i] = 1;
    rem--;
  }
  for (let i = 0; i < 7 && rem > 0; i++) {
    boxes[i] = 2;
    rem--;
  }
  return boxes;
}

export const Module10Lanthanoids: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string>('Gd');
  const [selectedOx, setSelectedOx] = useState<number>(3);
  const [consequenceTab, setConsequenceTab] = useState<'zr_hf' | 'basicity' | 'separation'>('zr_hf');

  const activeLn = useMemo(
    () => LANTHANOID_SERIES.find((l) => l.symbol === selectedSymbol) ?? LANTHANOID_SERIES[7],
    [selectedSymbol]
  );

  const ionCfg = useMemo(
    () => getTransitionIonConfiguration(activeLn.symbol, selectedOx),
    [activeLn.symbol, selectedOx]
  );

  const fBoxes = useMemo(
    () => buildFBoxes(ionCfg.valid && ionCfg.fElectrons !== null ? ionCfg.fElectrons : activeLn.fCountLn3),
    [ionCfg, activeLn.fCountLn3]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Inside Period 6, after Barium (<InlineMath math={String.raw`[\text{Xe}]\,6s^2`} />) and
          Lanthanum (<InlineMath math={String.raw`[\text{Xe}]\,5d^1 6s^2`} />), electrons enter the
          deeply buried inner <strong><InlineMath math={String.raw`4f`} /> subshell</strong> across
          fourteen elements from Cerium (<InlineMath math={String.raw`Z=58`} />) to Lutetium (
          <InlineMath math={String.raw`Z=71`} />). While neutral lanthanoids occasionally place an
          electron in <InlineMath math={String.raw`5d^1`} /> (<InlineMath math={String.raw`\text{La, Ce, Gd, Lu}`} />),
          their universal <strong><InlineMath math={String.raw`\text{Ln}^{3+}`} /> ions</strong>{' '}
          strip both <InlineMath math={String.raw`6s^2`} /> and any <InlineMath math={String.raw`5d`} />{' '}
          electron, leaving a clean <InlineMath math={String.raw`4f`} /> progression:
        </p>

        <BlockMath
          math={String.raw`\text{Ln}^{3+}:\ [\text{Xe}]\,4f^{\,Z-57} \qquad (\text{La}^{3+}:4f^0 \longrightarrow \text{Gd}^{3+}:4f^7 \longrightarrow \text{Lu}^{3+}:4f^{14})`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">Why +3 Predominates (and +2 / +4 Exceptions)</div>
            <p className="text-white/85">
              Because <InlineMath math={String.raw`\text{IE}_1+\text{IE}_2+\text{IE}_3`} /> balances
              favorably with high hydration/lattice energy of compact <InlineMath math={String.raw`\text{Ln}^{3+}`} />{' '}
              cations, <InlineMath math={String.raw`+3`} /> is universal. Anomalous states arise when
              attaining empty (<InlineMath math={String.raw`4f^0:\ \text{Ce}^{4+}`} />), half-filled (
              <InlineMath math={String.raw`4f^7:\ \text{Eu}^{2+},\ \text{Tb}^{4+}`} />), or closed (
              <InlineMath math={String.raw`4f^{14}:\ \text{Yb}^{2+}`} />) shells provides extra
              exchange/binding stabilization—making <InlineMath math={String.raw`\text{Ce}^{4+}`} />{' '}
              a strong oxidant and <InlineMath math={String.raw`\text{Eu}^{2+}`} /> a strong reductant!
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">Cause of Lanthanoid Contraction</div>
            <p className="text-white/85">
              Moving <InlineMath math={String.raw`\text{La}\to\text{Lu}`} />, nuclear charge increases
              by <InlineMath math={String.raw`+14`} /> protons while electrons are added into{' '}
              <strong>spatially diffuse, poorly shielding <InlineMath math={String.raw`4f`} /> orbitals</strong>.
              Effective nuclear charge (<InlineMath math={String.raw`Z_{\text{eff}}`} />) climbs steadily,
              contracting <InlineMath math={String.raw`\text{Ln}^{3+}`} /> ionic radius (Shannon CN=6)
              smoothly from <InlineMath math={String.raw`103.2\text{ pm}`} /> (<InlineMath math={String.raw`\text{La}^{3+}`} />)
              down to <InlineMath math={String.raw`86.1\text{ pm}`} /> (<InlineMath math={String.raw`\text{Lu}^{3+}`} />).
            </p>
          </div>
        </div>
      </section>

      {/* Signature Interactive Lab 10 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5" />
              Interactive Laboratory 10 · Signature Feature
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Lanthanoid 4f Configuration &amp; Shannon CN=6 Contraction Explorer
            </h3>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-fuchsia-500/15 border border-fuchsia-400/30 text-fuchsia-200">
            Z = {activeLn.z} · {activeLn.name}
          </span>
        </div>

        {/* All 15 Elements La..Lu Selector */}
        <div className="flex flex-wrap gap-1.5">
          {LANTHANOID_SERIES.map((ln) => (
            <button
              key={ln.symbol}
              type="button"
              onClick={() => {
                setSelectedSymbol(ln.symbol);
                setSelectedOx(3);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                selectedSymbol === ln.symbol
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {ln.symbol}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#060916] rounded-2xl border border-white/10 p-4 items-center">
          {/* Left: Selected Ion & 7 4f Orbital Boxes */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-base font-bold font-mono text-white">
                  {activeLn.symbol}³⁺ → {activeLn.ln3Config}{' '}
                  <span className="text-xs font-normal text-white/55">
                    (Neutral: {activeLn.neutralConfig})
                  </span>
                </div>
                <div className="text-xs font-mono text-cyan-300 mt-0.5">
                  Shannon CN=6 Ln³⁺ Radius: {activeLn.ln3RadiusPmCN6.toFixed(1)} pm
                </div>
              </div>
            </div>

            {/* Oxidation State buttons for selected Ln */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-white/60">Supported Ion State:</span>
              {activeLn.commonOxStates
                .filter((st) => getTransitionIonConfiguration(activeLn.symbol, st).valid)
                .map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedOx(st)}
                    className={`px-2.5 py-1 rounded-lg font-mono font-bold border cursor-pointer ${
                      selectedOx === st
                        ? 'bg-cyan-500 text-black border-cyan-400'
                        : 'bg-white/5 text-white/75 border-white/10'
                    }`}
                  >
                    {activeLn.symbol}
                    {st}+
                  </button>
                ))}
            </div>

            <div className="space-y-1">
              <div className="text-[11px] font-mono text-slate-400">
                4f Subshell Occupation ({ionCfg.valid ? ionCfg.configuration : activeLn.ln3Config})
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {fBoxes.map((v, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg border py-2 text-center font-mono text-sm font-bold ${
                      v === 1
                        ? 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                        : v === 2
                          ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                          : 'bg-white/[0.03] border-white/10 text-white/30'
                    }`}
                  >
                    {v === 0 ? '—' : v === 1 ? '↑' : '↑↓'}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-white/75">{activeLn.specialNote}</p>
          </div>

          {/* Right: Validated Shannon CN=6 Ln³⁺ Contraction Graph */}
          <div className="lg:col-span-6 space-y-2">
            <div className="text-xs font-mono text-white/60">
              Validated Ln³⁺ Ionic Radius (Shannon, CN = 6, pm) vs Atomic Number
            </div>
            <svg viewBox="0 0 430 190" className="w-full">
              <line x1="36" y1="20" x2="36" y2="155" stroke="#475569" strokeWidth="1.2" />
              <line x1="36" y1="155" x2="415" y2="155" stroke="#475569" strokeWidth="1.2" />
              <text x="30" y="34" textAnchor="end" fill="#64748b" fontSize="9" fontFamily="monospace">105</text>
              <text x="30" y="152" textAnchor="end" fill="#64748b" fontSize="9" fontFamily="monospace">84</text>

              <path
                d={LANTHANOID_SERIES.map((ln, idx) => {
                  const x = 48 + idx * 25.5;
                  const y = 155 - ((ln.ln3RadiusPmCN6 - 84) / (105 - 84)) * 125;
                  return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }).join(' ')}
                fill="none"
                stroke="#e879f9"
                strokeWidth="2.4"
              />

              {LANTHANOID_SERIES.map((ln, idx) => {
                const x = 48 + idx * 25.5;
                const y = 155 - ((ln.ln3RadiusPmCN6 - 84) / (105 - 84)) * 125;
                const isSel = ln.symbol === activeLn.symbol;
                return (
                  <g
                    key={ln.symbol}
                    onClick={() => {
                      setSelectedSymbol(ln.symbol);
                      setSelectedOx(3);
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isSel ? 5.5 : 3.5}
                      fill={isSel ? '#fbbf24' : '#e879f9'}
                      stroke="#060916"
                      strokeWidth="1.2"
                    />
                    <text
                      x={x}
                      y="170"
                      textAnchor="middle"
                      fill={isSel ? '#fbbf24' : '#94a3b8'}
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight={isSel ? '700' : '400'}
                    >
                      {ln.symbol}
                    </text>
                    {isSel && (
                      <text x={x} y={y - 9} textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                        {ln.ln3RadiusPmCN6} pm
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Consequences Interactive Explorer */}
        <div className="space-y-3 pt-2 border-t border-white/10 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['zr_hf', 'Consequence 1: Zr/Hf Twin Sizes'],
                ['basicity', 'Consequence 2: Hydroxide Basicity'],
                ['separation', 'Consequence 3: Difficult Separation'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setConsequenceTab(k)}
                className={`px-3 py-1.5 rounded-xl font-semibold border cursor-pointer ${
                  consequenceTab === k
                    ? 'bg-cyan-500 text-black border-cyan-400'
                    : 'bg-white/5 text-white/80 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#060916] border border-white/10 p-4 text-sm text-white/85">
            {consequenceTab === 'zr_hf' && (
              <p>
                <strong className="text-amber-300">Post-Lanthanoid 4d–5d Parity:</strong> Inserting the
                14 lanthanoids shrinks the atomic framework just enough to cancel adding a 6th shell:{' '}
                <InlineMath math={String.raw`r(\text{Zr}^{4+}) = 72\text{ pm} \approx r(\text{Hf}^{4+}) = 71\text{ pm}`} />{' '}
                (CN=6), and <InlineMath math={String.raw`\text{Nb} \approx \text{Ta}`} />,{' '}
                <InlineMath math={String.raw`\text{Mo} \approx \text{W}`} /> (highlighted in{' '}
                <span className="font-mono text-cyan-300">{CONGENERS_4D_5D_COMPARE[0].label}</span>).
              </p>
            )}
            {consequenceTab === 'basicity' && (
              <p>
                <strong className="text-cyan-300">Decreasing Basic Character of Ln(OH)₃:</strong>{' '}
                From <InlineMath math={String.raw`\text{La}^{3+}\ (103.2\text{ pm})`} /> to{' '}
                <InlineMath math={String.raw`\text{Lu}^{3+}\ (86.1\text{ pm})`} />, decreasing ionic
                radius increases polarizing power (Fajans’ rules), strengthening covalent M–O bond
                character and reducing hydroxide basicity:{' '}
                <InlineMath math={String.raw`\text{La(OH)}_3 > \cdots > \text{Lu(OH)}_3`} />.
              </p>
            )}
            {consequenceTab === 'separation' && (
              <p>
                <strong className="text-emerald-300">Chemical Similarity &amp; Separation:</strong>{' '}
                Because consecutive <InlineMath math={String.raw`\text{Ln}^{3+}`} /> ions share the
                same +3 charge and shrink by barely <InlineMath math={String.raw`1\text{–}2\text{ pm}`} />{' '}
                per step, their mineral occurrences co-crystallize together and require repeated
                ion-exchange chromatography rather than simple precipitation.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-4 text-xs sm:text-sm flex items-start gap-2.5">
        <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-300">Magnetism &amp; Colour in 4f Ions:</strong> Because{' '}
          <InlineMath math={String.raw`4f`} /> orbitals sit shielded inside <InlineMath math={String.raw`5s^2 5p^6`} />,
          ligands do NOT quench orbital angular momentum <InlineMath math={String.raw`L`} />—so simple{' '}
          <InlineMath math={String.raw`\sqrt{n(n+2)}`} /> fails for most lanthanoids except{' '}
          <InlineMath math={String.raw`4f^7\ \text{Gd}^{3+}`} /> (<InlineMath math={String.raw`L=0`} />)
          and <InlineMath math={String.raw`4f^0/4f^{14}`} />! Moreover, <InlineMath math={String.raw`f\text{–}f`} />{' '}
          absorption bands remain razor-sharp and pale across ligands.
        </div>
      </section>

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Poor mutual shielding of 4f electrons drives a steady decrease in comparable Ln³⁺ ionic radii from La³⁺ (103.2 pm) to Lu³⁺ (86.1 pm), producing identical 4d/5d congener sizes (Zr ≈ Hf), falling hydroxide basicity, and nearly twin chemical behavior across the series."
      />
    </article>
  );
};
