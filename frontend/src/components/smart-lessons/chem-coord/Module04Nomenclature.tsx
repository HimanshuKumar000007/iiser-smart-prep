import React, { useMemo, useState } from 'react';
import { Type } from 'lucide-react';
import { InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import {
  NOMENCLATURE_BENCHMARKS,
  nameToCoordinationFormula,
  parseAndNameCoordinationCompound,
} from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04Nomenclature: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'f2n' | 'n2f'>('f2n');
  const [formulaInput, setFormulaInput] = useState<string>('K4[Fe(CN)6]');
  const [nameInput, setNameInput] = useState<string>('Potassium hexacyanidoferrate(II)');

  const parsedF2N = useMemo(
    () => parseAndNameCoordinationCompound(formulaInput),
    [formulaInput]
  );
  const parsedN2F = useMemo(() => nameToCoordinationFormula(nameInput), [nameInput]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Systematic IUPAC rules translate any coordination formula into a single unambiguous name
          that reveals counterions, alphabetical ligands, ligand quantities, central metal charge,
          and donor-atom attachment:
        </p>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 text-sm space-y-2">
          <div className="font-bold text-cyan-300">Five Golden Rules of Coordination IUPAC Naming</div>
          <ol className="list-decimal list-inside space-y-1.5 text-white/85">
            <li><strong>Cation before anion</strong> in all salts—regardless of which ion is the complex.</li>
            <li>Inside a coordination entity, name <strong>ligands alphabetically BEFORE the central metal</strong> (ignoring prefixes like <em>di-, tri-, bis-, tris-</em>).</li>
            <li>Watch spelling &amp; endings: <code>ammine</code> has <strong>double m</strong> (<InlineMath math={String.raw`\text{NH}_3`} />); anionic ligands end in <strong>-ido</strong> in modern IUPAC (<InlineMath math={String.raw`\text{Cl}^-`} /> → <em>chlorido</em>, <InlineMath math={String.raw`\text{CN}^-`} /> → <em>cyanido</em>, <InlineMath math={String.raw`\text{C}_2\text{O}_4^{2-}`} /> → <em>oxalato</em>; older texts used <em>chloro/cyano</em>).</li>
            <li>Use <strong>bis, tris, tetrakis</strong> with parentheses when ligand names already contain multiplicative prefixes or numerals (e.g. <code>tris(ethane-1,2-diamine)</code>, <code>tris(oxalato)</code>).</li>
            <li>If the complex entity is <strong>anionic</strong>, add <strong>-ate</strong> to the metal root (<em>ferrate, cuprate, argentate, aurate, stannate, plumbate, cobaltate, nickelate, chromate, platinate</em>) followed immediately by oxidation state in parentheses—including <code>(0)</code> for neutral metal carbonyls!</li>
          </ol>
        </div>
      </section>

      {/* Interactive Lab 04 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5" />
              Interactive Laboratory 04 · Signature Feature
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Coordination Compound IUPAC Naming Studio
            </h3>
          </div>
          <div className="flex gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setMode('f2n')}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                mode === 'f2n' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-white/80 border-white/10'
              }`}
            >
              Formula → IUPAC Name
            </button>
            <button
              type="button"
              onClick={() => setMode('n2f')}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                mode === 'n2f' ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-white/5 text-white/80 border-white/10'
              }`}
            >
              IUPAC Name → Formula
            </button>
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {NOMENCLATURE_BENCHMARKS.map((b) => (
            <button
              key={b.formula}
              type="button"
              onClick={() => {
                setFormulaInput(b.formula);
                setNameInput(b.expectedName);
              }}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/85 cursor-pointer"
            >
              {mode === 'f2n' ? b.formula : b.expectedName}
            </button>
          ))}
        </div>

        {mode === 'f2n' ? (
          <div className="bg-[#060916] rounded-2xl border border-white/10 p-4 space-y-4">
            <div className="space-y-1.5 text-xs">
              <label className="text-white/70 font-semibold block">
                Enter Coordination Formula (supports NH3, H2O, CO, NO, F, Cl, Br, I, OH, CN, NO2, SCN, en, C2O4):
              </label>
              <input
                type="text"
                value={formulaInput}
                onChange={(e) => setFormulaInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D22] border border-white/20 font-mono text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {parsedF2N.valid ? (
              <div className="space-y-3">
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/35 p-4">
                  <div className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold">
                    Systematic IUPAC Name
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-white mt-0.5">
                    {parsedF2N.iupacName}
                  </div>
                  <div className="text-xs font-mono text-emerald-200/80 mt-1">
                    Metal: {parsedF2N.metalSymbol}(+{parsedF2N.oxidationState}) · CN = {parsedF2N.coordinationNumber} · Sphere: {parsedF2N.entityType}
                  </div>
                </div>
                <ul className="space-y-1 text-xs font-mono text-white/75">
                  {parsedF2N.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-3.5 text-xs text-rose-200">
                {parsedF2N.error}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[#060916] rounded-2xl border border-white/10 p-4 space-y-4">
            <div className="space-y-1.5 text-xs">
              <label className="text-white/70 font-semibold block">
                Select or enter a supported IUPAC name:
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D22] border border-white/20 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            {parsedN2F.valid ? (
              <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/35 p-4">
                <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-bold">
                  Coordination Formula
                </div>
                <div className="text-xl font-mono font-bold text-white mt-0.5">
                  {parsedN2F.formula}
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3.5 text-xs text-amber-200">
                {parsedN2F.error}
              </div>
            )}
          </div>
        )}

        {/* Consolidated Reference Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-3">Formula</th>
                <th className="py-2 px-3">Systematic IUPAC Name</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {NOMENCLATURE_BENCHMARKS.map((row) => (
                <tr key={row.formula} className="hover:bg-white/[0.02]">
                  <td className="py-1.5 px-3 font-mono font-bold text-cyan-300">{row.formula}</td>
                  <td className="py-1.5 px-3 text-white">{row.expectedName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 02 — Naming the Anionic Salt K₄[Fe(CN)₆]"
        principle="Cation first + anionic metal -ate suffix + oxidation state Roman numeral"
        problem={String.raw`Write the systematic IUPAC name of $\text{K}_4[\text{Fe(CN)}_6]$ step by step.`}
        steps={[
          {
            label: 'Step 1 · Split Cation & Anionic Complex',
            content: String.raw`Four $\text{K}^+$ counterions balance an anionic coordination entity $[\text{Fe(CN)}_6]^{4-}$. Name cation first: Potassium.`,
          },
          {
            label: 'Step 2 · Oxidation State & Ligands',
            content: String.raw`Six $\text{CN}^-$ ligands give <em>hexacyanido</em>. Oxidation state of Fe: $x + 6(-1) = -4 \implies x = +2 \implies \text{(II)}$.`,
          },
          {
            label: 'Step 3 · Anionic Metal Root',
            content: String.raw`Because $[\text{Fe(CN)}_6]^{4-}$ is anionic, iron becomes <em>ferrate</em>.`,
          },
        ]}
        answer="Potassium hexacyanidoferrate(II)."
      />

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="IUPAC naming places cations before anions and alphabetical ligands before the metal root (with -ate added solely on anionic complexes, bis/tris around substituted ligand names, and exact donor κ labels for ambidentate linkage isomers)."
      />
    </article>
  );
};
