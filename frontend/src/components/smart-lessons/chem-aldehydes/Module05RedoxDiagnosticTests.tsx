import React, { useState } from 'react';
import { TestTube, Check, X } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { CARBONYL_DIAGNOSTICS } from './chemAldehydesEngine';
import { BlockMath } from './MathView';

export const Module05RedoxDiagnosticTests: React.FC = () => {
  const [subId, setSubId] = useState<string>('ethanal');
  const active = CARBONYL_DIAGNOSTICS.find((d) => d.id === subId) || CARBONYL_DIAGNOSTICS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          5.1 Deoxygenation (<InlineMathPlaceholderClem />) &amp; Mild Aldehyde / Methyl-Ketone Diagnostic Tests
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">Clemmensen vs Wolff–Kishner</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Both convert <InlineMathPlaceholderCO /> → <InlineMathPlaceholderCH2 />. Use <strong>Clemmensen (Zn–Hg / conc. HCl)</strong> when molecule has base-sensitive esters/halides; use <strong>Wolff–Kishner (N₂H₄ / KOH, ethylene glycol, Δ)</strong> when molecule has acid-sensitive –OH/acetals!
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">Why Ketones Resist Mild Oxidants</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Aldehydes carry a weak C–H bond next to C=O, easily oxidised by mild Ag⁺ (Tollens’) or Cu²⁺ (Fehling’s); ketones require vigorous hot HNO₃/KMnO₄ C–C cleavage (Popoff’s rule).
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
          <BlockMath math={String.raw`\text{Iodoform Test: } \text{R–CO–CH}_3 + 3\text{I}_2 + 4\text{NaOH} \longrightarrow \text{R–COONa} + \text{CHI}_3\downarrow\ (\text{yellow}) + 3\text{NaI} + 3\text{H}_2\text{O}`} />
        </div>
      </section>

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <TestTube className="w-5 h-5 text-amber-400" />
            Tollens’, Fehling’s &amp; Iodoform Diagnostic Matrix
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {CARBONYL_DIAGNOSTICS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSubId(d.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                subId === d.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {d.name.split(' (')[0]} ({d.formula})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {[
            { label: 'Tollens’ ([Ag(NH₃)₂]⁺)', pass: active.tollens },
            { label: 'Fehling’s (Cu²⁺ Tartrate)', pass: active.fehling },
            { label: 'Iodoform (I₂ / NaOH)', pass: active.iodoform },
          ].map((t) => (
            <div
              key={t.label}
              className={`rounded-xl p-3.5 border flex items-center justify-between ${
                t.pass ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-rose-500/10 border-rose-500/25 text-rose-200'
              }`}
            >
              <span className="font-semibold">{t.label}</span>
              {t.pass ? <Check className="w-4 h-4 text-emerald-300" /> : <X className="w-4 h-4 text-rose-400" />}
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-300">{active.reason}</p>
      </section>

      {/* Worked Example #1 (1 of 3 in Chapter 17) */}
      <SolvedExampleCard
        title="Worked Example 1: Distinguishing Propanal, Propanone & Benzaldehyde with Chemical Tests"
        principle="Tollens’, Fehling’s & Haloform Specificity"
        problem="Propose simple chemical tests to distinguish (a) Propanal vs Propanone, and (b) Benzaldehyde vs Propanal."
        steps={[
          {
            label: '(a) Propanal vs Propanone',
            content: String.raw`\text{Propanal reduces Tollens’/Fehling’s (silver mirror / red } \text{Cu}_2\text{O); Propanone fails those yet gives yellow } \text{CHI}_3 \text{ ppt in Iodoform.}`,
          },
          {
            label: '(b) Benzaldehyde vs Propanal',
            content: String.raw`\text{Both reduce Tollens’, but ONLY aliphatic Propanal reduces Fehling’s solution cleanly on warming; Benzaldehyde fails Fehling’s!}`,
          },
        ]}
        answer="(a) Tollens’/Fehling’s (+) vs Iodoform (+); (b) Fehling’s (+) for Propanal vs (−) for Benzaldehyde"
        insight="Formic acid (HCOOH) ALSO reduces Tollens’ & Fehling’s because it structurally embeds an –CHO-like H–C=O unit!"
      />
    </div>
  );
};

function InlineMathPlaceholderClem() {
  return <span className="font-mono text-amber-300">Clemmensen vs Wolff–Kishner</span>;
}
function InlineMathPlaceholderCO() {
  return <span className="font-mono">&gt;C=O</span>;
}
function InlineMathPlaceholderCH2() {
  return <span className="font-mono">&gt;CH₂</span>;
}
