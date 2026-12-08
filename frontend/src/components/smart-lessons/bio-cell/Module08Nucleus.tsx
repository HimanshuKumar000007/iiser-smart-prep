import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';

type CentromerePos = 'metacentric' | 'submetacentric' | 'acrocentric' | 'telocentric';

const CENTROMERE_DATA: Record<
  CentromerePos,
  { title: string; arms: string; anaphaseShape: string; pRatio: number }
> = {
  metacentric: {
    title: 'Metacentric (Median Centromere)',
    arms: 'Two equal arms (p ≈ q)',
    anaphaseShape: 'V-shaped during anaphase migration',
    pRatio: 0.5,
  },
  submetacentric: {
    title: 'Submetacentric (Slightly Off-Centre)',
    arms: 'One shorter arm (p) and one longer arm (q)',
    anaphaseShape: 'L-shaped during anaphase migration',
    pRatio: 0.34,
  },
  acrocentric: {
    title: 'Acrocentric (Near End)',
    arms: 'One extremely short p arm and one very long q arm (human NOR/satellite chromosomes often acrocentric!)',
    anaphaseShape: 'J-shaped during anaphase migration',
    pRatio: 0.16,
  },
  telocentric: {
    title: 'Telocentric (Terminal Centromere)',
    arms: 'Centromere at terminal tip (single visible long arm q)',
    anaphaseShape: 'i-shaped (rod) during anaphase migration',
    pRatio: 0.06,
  },
};

export const Module08Nucleus: React.FC = () => {
  const [centPos, setCentPos] = useState<CentromerePos>('metacentric');
  const current = CENTROMERE_DATA[centPos];
  const centY = 20 + current.pRatio * 140;

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Nuclear Envelope, Non-Membranous Nucleolus, Chromatin &amp; Centromere Counting Rule
        </h3>
        <p>
          Bounded by a <strong>double nuclear envelope</strong> enclosing a narrow <strong>perinuclear space</strong> (outer membrane continuous with rough ER and studded with ribosomes), the nucleus exchanges RNA and nuclear proteins selectively via octagonal <strong>nuclear pore complexes</strong>. Inside the nucleoplasm sit <strong>chromatin</strong> (DNA coiled around basic histone octamers into <strong>nucleosomes</strong> + non-histone proteins) and one or more spherical <strong>nucleoli</strong>—<strong>non-membranous</strong> sites of active rRNA synthesis and ribosome subunit assembly.
        </p>
        <p className="text-sm text-slate-300">
          Interphase chromatin broadly distinguishes loosely packed, frequently transcribed <strong>euchromatin</strong> from densely stained <strong>heterochromatin</strong> (noting exceptions occur). During division, chromatin condenses into chromosomes carrying a primary constriction (<strong>centromere</strong>) flanked by disc-shaped spindle-attachment plaques (<strong>kinetochores</strong>), protective terminal <strong>telomeres</strong>, and occasional non-staining secondary constrictions (NOR → <strong>SAT-chromosomes</strong>).
        </p>
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs sm:text-sm text-amber-200">
          <strong>Foundational Centromere Rule for Cell Division (Modules 16–18):</strong> Chromosome count equals the number of independent <strong>centromeric units</strong>! Replicating DNA turns 1 chromosome (1 chromatid) into 1 chromosome (2 sister chromatids joined at ONE centromere)—doubling DNA content (2C → 4C) without doubling chromosome count!
        </div>
      </section>

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 08
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Chromosome Centromere-Position &amp; Arm Architecture Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {(['metacentric', 'submetacentric', 'acrocentric', 'telocentric'] as const).map((pos) => (
            <button
              key={pos}
              type="button"
              onClick={() => setCentPos(pos)}
              className={`px-3 py-1.5 rounded-xl capitalize cursor-pointer border ${
                centPos === pos ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {pos}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <svg viewBox="0 0 220 180" className="w-full max-w-[200px] mx-auto block" role="img" aria-label={current.title}>
            <rect width="220" height="180" rx="12" fill="#050814" />
            {/* Two sister chromatids pinched at centromere Y */}
            <line x1="94" y1="20" x2="105" y2={centY} stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
            <line x1="105" y1={centY} x2="90" y2="160" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
            <line x1="126" y1="20" x2="115" y2={centY} stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
            <line x1="115" y1={centY} x2="130" y2="160" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
            {/* Centromere + Kinetochores */}
            <ellipse cx="110" cy={centY} rx="12" ry="6" fill="#fbbf24" />
            <rect x="92" y={centY - 4} width="5" height="8" fill="#f43f5e" />
            <rect x="123" y={centY - 4} width="5" height="8" fill="#f43f5e" />
            <text x="150" y={centY + 4} fill="#fbbf24" fontSize="9.5">Centromere</text>
          </svg>

          <div className="space-y-2 text-xs sm:text-sm">
            <div className="font-bold text-cyan-300">{current.title}</div>
            <div><strong>Arm Proportions:</strong> {current.arms}</div>
            <div className="text-amber-300 font-mono text-xs">Anaphase Shape: {current.anaphaseShape}</div>
            <p className="text-xs text-slate-400">
              Count: <strong>1 Chromosome</strong> · <strong>2 Sister Chromatids</strong> (joined at 1 primary centromere) + 2 Kinetochore plates.
            </p>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Centromere Classifications Summary"
        headers={['Type', 'Centromere Position', 'Relative Arm Lengths (p vs q)', 'Anaphase Shape']}
        rows={[
          ['Metacentric', 'Median (Middle)', 'Equal (p ≈ q)', 'V-shaped'],
          ['Submetacentric', 'Slightly away from centre', 'One shorter (p), one longer (q)', 'L-shaped'],
          ['Acrocentric', 'Close to one end', 'One extremely short (p), one very long (q)', 'J-shaped'],
          ['Telocentric', 'Terminal tip', 'Single arm visible', 'i-shaped'],
        ]}
      />

      <ConceptualTrapCard>
        The <strong>nucleolus</strong> is NOT enclosed by any membrane! Also distinguish carefully: before anaphase separation, two sister chromatids joined at one centromere count as <strong>ONE chromosome</strong>, whereas two maternal + paternal homologues of the same pair count as <strong>TWO homologous chromosomes</strong>!
      </ConceptualTrapCard>
    </div>
  );
};
