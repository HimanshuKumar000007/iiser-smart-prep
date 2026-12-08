import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';

interface PrepMethodOption {
  id: string;
  label: string;
  targetDegree: string;
  reagents: string;
  equation: string;
  carbonDelta: string;
  limitation: string;
}

const PREP_METHODS: PrepMethodOption[] = [
  {
    id: 'nitro_red',
    label: 'Nitro Reduction',
    targetDegree: 'Pure 1° Alkyl or Aryl Amine',
    reagents: 'H₂/Pd–EtOH OR Sn + HCl OR Fe + HCl (industrial)',
    equation: String.raw`\text{C}_6\text{H}_5\text{NO}_2 + 6[\text{H}] \xrightarrow{\text{Fe/HCl}} \text{C}_6\text{H}_5\text{NH}_2 + 2\,\text{H}_2\text{O}`,
    carbonDelta: 'ΔC = 0 (Same carbon skeleton)',
    limitation: 'Fe + HCl is preferred commercially because FeCl₂ hydrolyses to regenerate HCl continuously!',
  },
  {
    id: 'ammonolysis',
    label: 'Ammonolysis of R–X',
    targetDegree: 'Mixture: 1° + 2° + 3° + 4° Salt',
    reagents: 'Ethanolic NH₃, 373 K, sealed tube',
    equation: String.raw`\text{R–X} \xrightarrow{\text{NH}_3} \text{RNH}_2 \xrightarrow{\text{R–X}} \text{R}_2\text{NH} \xrightarrow{\text{R–X}} \text{R}_3\text{N} \xrightarrow{\text{R–X}} \text{R}_4\text{N}^+\text{X}^-`,
    carbonDelta: 'Halide order: R–I > R–Br > R–Cl',
    limitation: 'Gives polyalkylated mixture unless huge excess NH₃ is used; fails on aryl halides (C–X partial double bond).',
  },
  {
    id: 'gabriel',
    label: 'Gabriel Phthalimide',
    targetDegree: 'Strictly Pure 1° Aliphatic Amine',
    reagents: '1) KOH(alc)   2) R–X (1° alkyl)   3) NaOH(aq)',
    equation: String.raw`\text{Phthalimide} \xrightarrow{\text{KOH}} \text{K}^+\text{Salt}^- \xrightarrow{\text{R–X}} N\text{-Alkylphthalimide} \xrightarrow{\text{NaOH(aq)}} \text{R–NH}_2`,
    carbonDelta: 'ΔC = 0 relative to R–X',
    limitation: 'CANNOT synthesise Aniline (ArNH₂) because aryl halides do NOT undergo SN2 displacement with potassium phthalimide!',
  },
  {
    id: 'hoffmann',
    label: 'Hoffmann Bromamide',
    targetDegree: 'Pure 1° Amine (−1 Carbon)',
    reagents: 'Br₂ + 4 NaOH / KOH (aq or alc)',
    equation: String.raw`\text{R–CONH}_2 + \text{Br}_2 + 4\,\text{NaOH} \longrightarrow \text{R–NH}_2 + \text{Na}_2\text{CO}_3 + 2\,\text{NaBr} + 2\,\text{H}_2\text{O}`,
    carbonDelta: 'ΔC = −1 Carbon (Step-down degradation!)',
    limitation: 'Works for BOTH aliphatic AND aromatic amides (benzamide → aniline cleanly; contrast with nitrile reduction which keeps C!).',
  },
];

export const Module02Preparations: React.FC = () => {
  const [methodId, setMethodId] = useState<string>('gabriel');
  const current = PREP_METHODS.find((m) => m.id === methodId) || PREP_METHODS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Core Routes */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Nitro, Nitrile &amp; Amide Reduction vs Ammonolysis
        </h3>
        <p>
          Reducing nitroarenes with <InlineMath math={String.raw`\text{Sn/HCl}`} /> or catalytic <InlineMath math={String.raw`\text{Fe/HCl}`} /> cleanly yields aromatic amines. Nitriles reduced with{' '}
          <InlineMath math={String.raw`\text{H}_2/\text{Ni}`} />, <InlineMath math={String.raw`\text{Na(Hg)}/\text{C}_2\text{H}_5\text{OH}`} /> (Mendius), or{' '}
          <InlineMath math={String.raw`\text{LiAlH}_4`} /> produce <InlineMath math={String.raw`1^\circ`} /> amines with <strong>one extra carbon</strong> (<InlineMath math={String.raw`\text{R–X} \to \text{R–CN} \to \text{R–CH}_2\text{NH}_2`} />), whereas{' '}
          <InlineMath math={String.raw`\text{LiAlH}_4`} /> reduction of <InlineMath math={String.raw`\text{RCONH}_2`} /> preserves the carbon count.
        </p>
        <p className="text-sm text-slate-300">
          By contrast, heating alkyl halides with ethanolic <InlineMath math={String.raw`\text{NH}_3`} /> in a sealed tube causes stepwise nucleophilic substitution through <InlineMath math={String.raw`1^\circ, 2^\circ, 3^\circ`} /> amines to quaternary ammonium salts (<InlineMath math={String.raw`\text{R}_4\text{N}^+\text{X}^-`} />).
        </p>
      </section>

      {/* Gabriel & Hoffmann */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Gabriel Phthalimide Synthesis &amp; Hoffmann Bromamide Degradation
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl border border-cyan-500/25 bg-[#091225] p-4 space-y-2">
            <div className="font-bold text-cyan-300">Gabriel Phthalimide (Pure 1° Aliphatic)</div>
            <p className="text-xs text-slate-300">
              Phthalimide reacts with ethanolic <InlineMath math={String.raw`\text{KOH}`} /> to give potassium phthalimide, which undergoes clean <InlineMath math={String.raw`\text{S}_\text{N}2`} /> attack on{' '}
              <InlineMath math={String.raw`1^\circ`} /> alkyl halides. Hydrolysis releases pure <InlineMath math={String.raw`\text{RNH}_2`} />.{' '}
              <strong>Critical Exception:</strong> Fails for aniline (<InlineMath math={String.raw`\text{C}_6\text{H}_5\text{NH}_2`} />) because aryl halides resist <InlineMath math={String.raw`\text{S}_\text{N}2`} />.
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-[#161020] p-4 space-y-2">
            <div className="font-bold text-amber-300">Hoffmann Bromamide (−1 Carbon)</div>
            <p className="text-xs text-slate-300">
              Treating an amide (<InlineMath math={String.raw`\text{RCONH}_2`} />) with <InlineMath math={String.raw`\text{Br}_2`} /> and <InlineMath math={String.raw`4\text{ NaOH}`} /> triggers alkyl/aryl migration (retention of configuration) leaving one fewer carbon (<InlineMath math={String.raw`\text{RNH}_2`} />). Works cleanly for BOTH aliphatic and aromatic amines!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 02
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Amine Synthesis Strategy &amp; Yield Selector
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {PREP_METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMethodId(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                methodId === m.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2.5">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-emerald-300">{current.targetDegree}</span>
            <span className="text-amber-300">{current.carbonDelta}</span>
          </div>
          <div className="text-xs text-slate-300 font-semibold">Reagents: {current.reagents}</div>
          <BlockMath math={current.equation} />
          <p className="text-xs text-slate-400">Exam Caution: {current.limitation}</p>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 1 — Chain-Length Control: Propanamide → Ethanamine vs Propan-1-amine"
        principle="Choose between LiAlH₄ reduction (preserves carbonyl C) and Hoffmann Bromamide (−1 C step-down)."
        problem="Convert (a) ethanoic acid to methanamine (−1 C), and (b) chloromethane to ethanamine (+1 C)."
        steps={[
          {
            label: '(a) One-Carbon Step-Down',
            content: String.raw`\text{CH}_3\text{COOH} \xrightarrow{\text{NH}_3,\,\Delta} \text{CH}_3\text{CONH}_2 \xrightarrow{\text{Br}_2 + 4\,\text{NaOH}} \text{CH}_3\text{NH}_2\ (\text{Hoffmann Bromamide}).`,
          },
          {
            label: '(b) One-Carbon Step-Up',
            content: String.raw`\text{CH}_3\text{Cl} \xrightarrow{\text{ethanolic KCN}} \text{CH}_3\text{C}\equiv\text{N} \xrightarrow{\text{LiAlH}_4 \text{ or }\text{Na/EtOH}} \text{CH}_3\text{CH}_2\text{NH}_2.`,
          },
        ]}
        answer="(a) NH₃/Δ then Br₂/NaOH → CH₃NH₂; (b) KCN then LiAlH₄ → CH₃CH₂NH₂"
        insight="Pairing KCN (+1 C) and Hoffmann Bromamide (−1 C) lets you step cleanly up or down any homologous amine chain!"
      />
    </div>
  );
};
